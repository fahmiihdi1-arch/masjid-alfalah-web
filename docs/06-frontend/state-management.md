# State Management — Pengelolaan State

## Ringkasan

Frontend Website Profil Masjid Al-Falah Baluwarti **tidak menggunakan state management library eksternal** (seperti Redux, Zustand, atau React Context untuk state global). State dikelola menggunakan pendekatan berikut:

1. **React `useState`** untuk state komponen lokal.
2. **React `useEffect`** untuk side effects (data fetching).
3. **`sessionStorage` browser** untuk state autentikasi (token JWT).
4. **Next.js Server Components** untuk data yang diambil di sisi server.

## State Lokal (Komponen)

Setiap komponen mengelola state-nya sendiri menggunakan `useState`. Contoh:

### Halaman Kontak (`app/kontak/page.js`)

```javascript
const [form, setForm] = useState({
  nama: "", email: "", subjek: "", pesan: ""
});
const [statusKirim, setStatusKirim] = useState(null);
const [sedangKirim, setSedangKirim] = useState(false);
```

### Halaman Kelola Berita (`app/kelola/berita/page.js`)

```javascript
const [daftar, setDaftar] = useState([]);
const [form, setForm] = useState(FORM_AWAL);
const [editSlug, setEditSlug] = useState("");
const [pesanInfo, setPesanInfo] = useState(null);
const [memuat, setMemuat] = useState(true);
const [menyimpan, setMenyimpan] = useState(false);
```

## State Global: Autentikasi

State autentikasi (token JWT) disimpan di `sessionStorage` browser dan diakses melalui fungsi helper di `frontend/lib/auth.js`:

| Fungsi | Deskripsi |
|--------|-----------|
| `simpanToken({ access, refresh })` | Menyimpan access dan refresh token ke sessionStorage |
| `ambilAccessToken()` | Mengambil access token dari sessionStorage |
| `ambilRefreshToken()` | Mengambil refresh token dari sessionStorage |
| `hapusToken()` | Menghapus keduanya dari sessionStorage |

**Kunci penyimpanan:**
- `masjid_access_token` — Access token JWT
- `masjid_refresh_token` — Refresh token JWT

**Alur autentikasi:**
1. User login di `/kelola/login`.
2. Frontend memanggil `POST /api/auth/token/`.
3. Token disimpan di sessionStorage.
4. Setiap request ke endpoint admin menyertakan token dalam header `Authorization: Bearer <token>`.
5. Jika token kadaluarsa (401), token dihapus dan user diarahkan ke login.

## Data Fetching State

Data yang diambil dari API disimpan dalam state komponen lokal. Tidak ada cache state global (seperti React Query atau SWR). Setiap halaman yang membutuhkan data akan mengambilnya sendiri.

### Contoh Pola Data Fetching (Server Component):

```javascript
export default async function ProfilPage() {
  let profil = null;
  try {
    profil = await ambilApi("profil/", { revalidate: 300 });
  } catch {}
  // profil tersedia dalam state lokal komponen
}
```

### Contoh Pola Data Fetching (Client Component):

```javascript
useEffect(() => {
  muatBerita();
}, [muatBerita]);

const muatBerita = useCallback(async () => {
  const token = ambilAccessToken();
  const data = await ambilApi("kelola/berita/", { revalidate: 0, token });
  setDaftar(Array.isArray(data) ? data : data?.results || []);
}, [router]);
```

## Revalidasi dan Cache

Next.js menggunakan parameter `revalidate` untuk mengontrol cache:

| Nilai `revalidate` | Arti | Digunakan di |
|-------------------|------|-------------|
| `60` | Cache 60 detik | Halaman publik (profil, tautan, layanan, berita, agenda) |
| `120` | Cache 120 detik | Halaman beranda (profil) |
| `300` | Cache 300 detik | Halaman profil, widget WhatsApp, baris jadwal shalat |
| `0` | Tanpa cache (selalu fresh) | Halaman admin (mutasi data) |

## Keterbatasan

1. **Tidak ada state global untuk data:** Setiap halaman mengambil data sendiri, tidak ada shared cache.
2. **Tidak ada optimistic update:** Update data dilakukan setelah respons server berhasil.
3. **Tidak ada persisten state selain token:** Data formulir tidak disimpan saat refresh halaman.
4. **Token disimpan di sessionStorage:** Hilang saat tab ditutup, memerlukan login ulang.

## Rekomendasi Target State

Untuk skala lebih besar, pertimbangkan:

1. **React Query / SWR:** Untuk cache data dan revalidasi otomatis.
2. **Zustand / Redux Toolkit:** Untuk state global yang lebih terstruktur.
3. **React Context:** Untuk state autentikasi yang lebih terintegrasi dengan React.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0