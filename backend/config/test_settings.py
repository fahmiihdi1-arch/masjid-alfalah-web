"""Konfigurasi khusus test: SQLite in-memory, cache lokal, tanpa koneksi Supabase."""

import os

os.environ.setdefault("DJANGO_SECRET_KEY", "test-secret-key-tidak-dipakai-produksi")
os.environ.setdefault("DJANGO_DEBUG", "True")

from .settings import *  # noqa: E402,F401,F403

DEBUG = False
SECRET_KEY = "test-secret-key-tidak-dipakai-produksi"
SECURE_SSL_REDIRECT = False
SECURE_HSTS_SECONDS = 0
ALLOWED_HOSTS = ["testserver", "localhost", "127.0.0.1"]

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": ":memory:",
    }
}

CACHES = {
    "default": {
        "BACKEND": "django.core.cache.backends.locmem.LocMemCache",
        "LOCATION": "portal-tests",
    }
}

PASSWORD_HASHERS = ["django.contrib.auth.hashers.MD5PasswordHasher"]
EMAIL_BACKEND = "django.core.mail.backends.locmem.EmailBackend"
