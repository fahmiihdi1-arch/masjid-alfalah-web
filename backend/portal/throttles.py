
from rest_framework.throttling import UserRateThrottle


class PesanThrottle(UserRateThrottle):
    scope = "pesan"
