import json
import math
import urllib.parse
import urllib.request
from datetime import date

from django.conf import settings
from django.core.cache import cache
from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


def _request_json(url, method="GET", payload=None, api_key="", timeout=10):
    headers = {"Accept": "application/json"}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
        headers["X-API-Key"] = api_key

    data = None
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode("utf-8")

    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _hitung_jadwal_shalat(tgl, lintang, bujur, zona_jam):
    day_of_year = tgl.timetuple().tm_yday
    lat_rad = math.radians(lintang)
    decl = math.radians(-23.44) * math.cos(
        math.radians((360 / 365) * (day_of_year + 10))
    )

    def hour_angle(sudut_derajat):
        cos_ha = (
            math.cos(math.radians(sudut_derajat))
            - math.sin(lat_rad) * math.sin(decl)
        ) / (math.cos(lat_rad) * math.cos(decl))
        cos_ha = max(-1.0, min(1.0, cos_ha))
        return math.degrees(math.acos(cos_ha)) / 15.0

    bujur_standar = zona_jam * 15.0
    transit = 12.0 + (bujur_standar - bujur) / 15.0

    ha_subuh = hour_angle(90.0 + 20.0)
    ha_terbit = hour_angle(90.0 + 0.833)
    ha_maghrib = hour_angle(90.0 + 0.833)
    ha_isya = hour_angle(90.0 + 18.0)

    tan_zenith_ashar = 1.0 + abs(math.tan(lat_rad - decl))
    cos_ha_ashar = (
        (1.0 / tan_zenith_ashar) - math.sin(lat_rad) * math.sin(decl)
    ) / (math.cos(lat_rad) * math.cos(decl))
    ha_ashar = math.degrees(math.acos(max(-1.0, min(1.0, cos_ha_ashar)))) / 15.0

    subuh_jam = transit - ha_subuh
    terbit_jam = transit - ha_terbit
    ashar_jam = transit + ha_ashar
    maghrib_jam = transit + ha_maghrib
    isya_jam = transit + ha_isya

    def to_hhmm(jam_val):
        menit = int(round((jam_val % 24) * 60)) % (24 * 60)
        return f"{menit // 60:02d}:{menit % 60:02d}"

    return {
        "imsak": to_hhmm(subuh_jam - (10 / 60)),
        "subuh": to_hhmm(subuh_jam),
        "terbit": to_hhmm(terbit_jam),
        "dhuha": to_hhmm(terbit_jam + (25 / 60)),
        "dzuhur": to_hhmm(transit + (2 / 60)),
        "ashar": to_hhmm(ashar_jam),
        "maghrib": to_hhmm(maghrib_jam),
        "isya": to_hhmm(isya_jam),
    }


def _label_zona(zona):
    if zona == 7:
        return "WIB"
    if zona == 8:
        return "WITA"
    if zona == 9:
        return "WIT"
    return f"UTC+{zona}"


@api_view(["GET"])
@permission_classes([AllowAny])
def whatsapp_api(request):
    raw_nomor = getattr(settings, "WHATSAPP_NOMOR", "6281234567890")
    nomor = "".join(ch for ch in str(raw_nomor) if ch.isdigit())
    if nomor.startswith("0"):
        nomor = "62" + nomor[1:]

    label = getattr(settings, "WHATSAPP_LABEL", "Sekretariat & Layanan Jamaah Masjid")
    pesan_awal = getattr(
        settings,
        "WHATSAPP_PESAN_AWAL",
        "Assalamu'alaikum, saya ingin bertanya terkait layanan masjid.",
    )
    pesan = request.query_params.get("pesan", "").strip() or pesan_awal
    wa_url = f"https://wa.me/{nomor}?text={urllib.parse.quote(pesan)}"

    return Response({
        "nomor": nomor,
        "nomor_format": f"+{nomor}" if nomor else "",
        "label": label,
        "pesan_awal": pesan_awal,
        "wa_url": wa_url,
    })


@api_view(["GET"])
@permission_classes([AllowAny])
def jadwal_shalat_api(request):
    tgl_param = request.query_params.get("tanggal")
    try:
        tgl = date.fromisoformat(tgl_param) if tgl_param else timezone.localdate()
    except ValueError:
        return Response(
            {"detail": "Parameter tanggal harus berformat YYYY-MM-DD."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    kota = request.query_params.get("kota") or getattr(settings, "MASJID_LOKASI_NAMA", "Surakarta")
    lintang = float(request.query_params.get("lintang") or getattr(settings, "MASJID_LINTANG", -7.5755))
    bujur = float(request.query_params.get("bujur") or getattr(settings, "MASJID_BUJUR", 110.8243))
    zona = int(request.query_params.get("zona") or getattr(settings, "MASJID_ZONA_WAKTU", 7))

    cache_key = f"jadwal_shalat_{tgl.isoformat()}_{lintang}_{bujur}_{zona}"
    cached = cache.get(cache_key)
    if cached:
        return Response(cached)

    base_khgt_api = (
        getattr(settings, "JADWAL_SHALAT_API_URL", "").strip()
        or getattr(settings, "KHGT_API_URL", "").strip()
    ).rstrip("/")
    api_key = (
        getattr(settings, "JADWAL_SHALAT_API_KEY", "").strip()
        or getattr(settings, "KHGT_API_KEY", "").strip()
    )

    if base_khgt_api:
        schedule_url = (
            base_khgt_api
            if base_khgt_api.endswith("/sholat/schedule")
            else f"{base_khgt_api}/sholat/schedule"
        )
        try:
            ext_res = _request_json(
                schedule_url,
                method="POST",
                payload={
                    "lat": lintang,
                    "lng": bujur,
                    "date": tgl.isoformat(),
                    "mode": "daily",
                },
                api_key=api_key,
                timeout=10,
            )
            raw_data = ext_res.get("data") if isinstance(ext_res, dict) else ext_res
            if isinstance(raw_data, list) and raw_data:
                raw_data = raw_data[0]
            if isinstance(raw_data, dict):
                jadwal_norm = {
                    "imsak": raw_data.get("imsak") or raw_data.get("Imsak") or "",
                    "subuh": raw_data.get("subuh") or raw_data.get("fajr") or raw_data.get("Fajr") or "",
                    "terbit": raw_data.get("terbit") or raw_data.get("sunrise") or raw_data.get("Sunrise") or "",
                    "dhuha": raw_data.get("dhuha") or raw_data.get("Dhuha") or "",
                    "dzuhur": raw_data.get("dzuhur") or raw_data.get("dhuhr") or raw_data.get("Dhuhr") or "",
                    "ashar": raw_data.get("ashar") or raw_data.get("asr") or raw_data.get("Asr") or "",
                    "maghrib": raw_data.get("maghrib") or raw_data.get("Maghrib") or "",
                    "isya": raw_data.get("isya") or raw_data.get("isha") or raw_data.get("Isha") or "",
                }
                if jadwal_norm["subuh"] and jadwal_norm["maghrib"]:
                    payload_out = {
                        "sumber": "khgt_api",
                        "tanggal": tgl.isoformat(),
                        "lokasi": kota,
                        "koordinat": {"lintang": lintang, "bujur": bujur},
                        "zona_waktu": _label_zona(zona),
                        "jadwal": jadwal_norm,
                    }
                    cache.set(cache_key, payload_out, timeout=3600)
                    return Response(payload_out)
        except Exception:
            pass

    jadwal = _hitung_jadwal_shalat(tgl, lintang, bujur, zona)
    payload_out = {
        "sumber": "kalkulasi_lokal",
        "tanggal": tgl.isoformat(),
        "lokasi": kota,
        "koordinat": {"lintang": lintang, "bujur": bujur},
        "zona_waktu": _label_zona(zona),
        "jadwal": jadwal,
    }
    cache.set(cache_key, payload_out, timeout=3600)
    return Response(payload_out)


@api_view(["GET"])
@permission_classes([AllowAny])
def khgt_api(request):
    tgl_param = request.query_params.get("tanggal")
    try:
        tgl = date.fromisoformat(tgl_param) if tgl_param else timezone.localdate()
    except ValueError:
        return Response(
            {"detail": "Parameter tanggal harus berformat YYYY-MM-DD."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    cache_key = f"khgt_kalender_{tgl.isoformat()}"
    cached = cache.get(cache_key)
    if cached:
        return Response(cached)

    khgt_url = getattr(settings, "KHGT_API_URL", "").strip().rstrip("/")
    khgt_key = getattr(settings, "KHGT_API_KEY", "").strip()
    standar = getattr(
        settings,
        "KHGT_STANDAR_LABEL",
        "KHGT - Majelis Tarjih & Tajdid PP Muhammadiyah",
    )

    if khgt_url:
        today_url = (
            khgt_url
            if khgt_url.endswith("/calendar/today")
            else f"{khgt_url}/calendar/today"
        )
        try:
            query = urllib.parse.urlencode({"date": tgl.isoformat()})
            sep = "&" if "?" in today_url else "?"
            ext_res = _request_json(f"{today_url}{sep}{query}", api_key=khgt_key, timeout=10)
            data_khgt = ext_res.get("data") if isinstance(ext_res, dict) and "data" in ext_res else ext_res
            if isinstance(data_khgt, dict):
                hijri_teks = (
                    data_khgt.get("hijri_formatted")
                    or data_khgt.get("tanggal_hijriyah")
                    or ""
                )
                if hijri_teks:
                    payload_out = {
                        "sumber": "khgt_api",
                        "standar": standar,
                        "tanggal_masehi": tgl.isoformat(),
                        "masehi_formatted": data_khgt.get("masehi_formatted", ""),
                        "tanggal_hijriyah": hijri_teks,
                        "detail": data_khgt.get("hijri_date") or {},
                    }
                    cache.set(cache_key, payload_out, timeout=3600)
                    return Response(payload_out)
        except Exception:
            pass

    jd = int((tgl.toordinal() + 1721424.5) + 0.5)
    hijri_days = jd - 1948440 + 10632
    n_cyc = (hijri_days - 1) // 10631
    hijri_days = hijri_days - 10631 * n_cyc + 354
    j_cyc = (
        ((10985 - hijri_days) // 5316) * ((50 * hijri_days) // 17719)
        + (hijri_days // 5670) * ((43 * hijri_days) // 15238)
    )
    hijri_days = (
        hijri_days
        - ((30 - j_cyc) // 15) * ((17719 * j_cyc) // 50)
        - (j_cyc // 16) * ((15238 * j_cyc) // 43)
        + 29
    )
    bulan_h = (24 * hijri_days) // 709
    tanggal_h = hijri_days - (709 * bulan_h) // 24
    tahun_h = 30 * n_cyc + j_cyc - 30

    bulan_list = [
        "Muharram", "Safar", "Rabiul Awal", "Rabiul Akhir",
        "Jumadil Awal", "Jumadil Akhir", "Rajab", "Syaban",
        "Ramadhan", "Syawal", "Dzulqaidah", "Dzulhijjah",
    ]
    hari_list = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Ahad"]
    hari_id = hari_list[tgl.weekday()]
    nama_bulan = bulan_list[(bulan_h - 1) % 12]

    payload_out = {
        "sumber": "kalkulasi_cadangan",
        "standar": standar,
        "tanggal_masehi": tgl.isoformat(),
        "hari": hari_id,
        "tanggal_hijriyah": f"{hari_id}, {tanggal_h} {nama_bulan} {tahun_h} H",
        "detail": {
            "hari_ke": tanggal_h,
            "bulan_hijriyah": nama_bulan,
            "tahun_hijriyah": tahun_h,
        },
    }
    cache.set(cache_key, payload_out, timeout=3600)
    return Response(payload_out)


@api_view(["GET", "POST"])
@permission_classes([AllowAny])
def chathpt_api(request):
    if request.method == "GET":
        pertanyaan = (
            request.query_params.get("pertanyaan")
            or request.query_params.get("pesan")
            or ""
        ).strip()
        if not pertanyaan:
            return Response({
                "status": "aktif",
                "metode_utama": "POST",
                "contoh_body": {"pertanyaan": "Ketentuan shalat jamak dan qashar menurut HPT"},
                "chathpt_url": getattr(settings, "CHATHPT_API_URL", "").strip(),
            })
    else:
        pertanyaan = (
            request.data.get("pertanyaan")
            or request.data.get("pesan")
            or ""
        ).strip()

    if not pertanyaan:
        return Response(
            {"detail": "Field 'pertanyaan' wajib diisi."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    chathpt_url = getattr(settings, "CHATHPT_API_URL", "").strip()
    chathpt_key = getattr(settings, "CHATHPT_API_KEY", "").strip()
    timeout = int(getattr(settings, "CHATHPT_TIMEOUT_DETIK", 15))

    if chathpt_url:
        try:
            res = _request_json(
                chathpt_url,
                method="POST",
                payload={
                    "pertanyaan": pertanyaan,
                    "query": pertanyaan,
                    "pesan": pertanyaan,
                },
                api_key=chathpt_key,
                timeout=timeout,
            )
            if isinstance(res, dict):
                jawaban = (
                    res.get("jawaban")
                    or res.get("answer")
                    or res.get("response")
                    or res.get("data")
                )
                rujukan = (
                    res.get("rujukan")
                    or res.get("sources")
                    or res.get("references")
                    or ["Himpunan Putusan Tarjih (HPT) - Majelis Tarjih & Tajdid PP Muhammadiyah"]
                )
                if jawaban:
                    return Response({
                        "sumber": "chathpt_eksternal",
                        "pertanyaan": pertanyaan,
                        "jawaban": jawaban,
                        "rujukan": rujukan if isinstance(rujukan, list) else [str(rujukan)],
                    })
        except Exception:
            pass

        return Response({
            "sumber": "tautan_hpt_resmi",
            "pertanyaan": pertanyaan,
            "jawaban": (
                f"Pertanyaan Anda terkait \"{pertanyaan}\" dapat dirujuk langsung melalui portal resmi "
                f"HPT Muhammadiyah di {chathpt_url}."
            ),
            "tautan_hpt": chathpt_url,
            "rujukan": [
                "Himpunan Putusan Tarjih (HPT) - Majelis Tarjih & Tajdid PP Muhammadiyah",
                chathpt_url,
            ],
        })

    return Response({
        "sumber": "mode_konfigurasi",
        "pertanyaan": pertanyaan,
        "jawaban": (
            "Endpoint ChatHPT belum dikonfigurasi (CHATHPT_API_URL kosong). "
            "Silakan atur variabel CHATHPT_API_URL dan CHATHPT_API_KEY di berkas .env backend."
        ),
        "rujukan": ["Himpunan Putusan Tarjih (HPT) - Majelis Tarjih & Tajdid Muhammadiyah"],
    })