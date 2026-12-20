from rest_framework.throttling import AnonRateThrottle

class PesanThrottle(AnonRateThrottle):
    """Membatasi pengiriman pesan kontak; laju diatur di settings (scope 'pesan')."""

    scope = "pesan"