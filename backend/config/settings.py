
"""
Django settings for config project.
"""

from pathlib import Path
import os
from datetime import timedelta

import dj_database_url
from django.core.exceptions import ImproperlyConfigured
from dotenv import load_dotenv


# ==================================================
# BASE DIRECTORY & ENVIRONMENT
# ==================================================

BASE_DIR = Path(__file__).resolve().parent.parent

env_file = BASE_DIR / ".env"

if env_file.exists():
    load_dotenv(env_file)


# ==================================================
# SECURITY
# ==================================================

SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY")

if not SECRET_KEY:
    raise ImproperlyConfigured("DJANGO_SECRET_KEY belum diatur")

DEBUG = (
    os.getenv("DJANGO_DEBUG", os.getenv("DEBUG", "False")).lower() == "true"
)

ALLOWED_HOSTS = [
    h.strip()
    for h in os.getenv(
        "ALLOWED_HOSTS",
        "localhost,127.0.0.1"
    ).split(",")
    if h.strip()
]


# Header keamanan untuk produksi (HTTPS)
if not DEBUG:
    SECURE_SSL_REDIRECT = os.getenv("SECURE_SSL_REDIRECT", "True").lower() == "true"
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_HSTS_SECONDS = int(os.getenv("SECURE_HSTS_SECONDS", "31536000"))
    SECURE_HSTS_INCLUDE_SUBDOMAINS = True
    SECURE_HSTS_PRELOAD = True
    SECURE_CONTENT_TYPE_NOSNIFF = True
    SECURE_REFERRER_POLICY = "same-origin"
    X_FRAME_OPTIONS = "DENY"


# ==================================================
# CORS & CSRF
# ==================================================

CORS_ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ALLOWED_ORIGINS",
        "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",")
    if origin.strip()
]

CSRF_TRUSTED_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "CSRF_TRUSTED_ORIGINS",
        "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",")
    if origin.strip()
]


# ==================================================
# APPLICATION DEFINITION
# ==================================================

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'corsheaders',
    'rest_framework',
    'rest_framework_simplejwt',
    'rest_framework_simplejwt.token_blacklist',
    'drf_spectacular',
    'portal',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'


# ==================================================
# DJANGO REST FRAMEWORK
# ==================================================

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticated"
    ],
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
    "DEFAULT_THROTTLE_RATES": {
        "pesan": "100/hour"
    },
    "DEFAULT_PAGINATION_CLASS": "portal.pagination.PortalPagination",
    "PAGE_SIZE": 10,
}


# ==================================================
# JWT
# ==================================================

SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=30),
    "REFRESH_TOKEN_LIFETIME": timedelta(days=1),
    "ROTATE_REFRESH_TOKENS": True,
    "BLACKLIST_AFTER_ROTATION": True,
    "UPDATE_LAST_LOGIN": True,
}


# ==================================================
# API DOCUMENTATION
# ==================================================

SPECTACULAR_SETTINGS = {
    "TITLE": "API Website Sistem Informasi Masjid",
    "DESCRIPTION": (
        "REST API untuk profil, program, berita, agenda, dan pesan masuk."
    ),
    "VERSION": "1.0.0",
    "SERVE_INCLUDE_SCHEMA": False,
}


# ==================================================
# DATABASE SUPABASE
# ==================================================

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv('SUPABASE_DB_NAME'),
        'USER': os.getenv('SUPABASE_DB_USER'),
        'PASSWORD': os.getenv('SUPABASE_DB_PASSWORD'),
        'HOST': os.getenv('SUPABASE_DB_HOST'),
        'PORT': os.getenv('SUPABASE_DB_PORT', '5432'),
        'OPTIONS': {
            'sslmode': 'require',
        },
    }
}


# ==================================================
# CACHE
# ==================================================

CACHE_URL = os.getenv("CACHE_URL") or os.getenv("REDIS_URL", "")

if CACHE_URL:
    CACHES = {
        "default": {
            "BACKEND": "django.core.cache.backends.redis.RedisCache",
            "LOCATION": CACHE_URL,
        }
    }
else:
    CACHES = {
        "default": {
            "BACKEND": "django.core.cache.backends.locmem.LocMemCache",
            "LOCATION": "masjid-alfalah-cache",
        }
    }

PUBLIC_API_CACHE_TTL = int(os.getenv("PUBLIC_API_CACHE_TTL", "60"))


# ==================================================
# PASSWORD VALIDATION
# ==================================================

AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': (
            'django.contrib.auth.password_validation.'
            'UserAttributeSimilarityValidator'
        ),
    },
    {
        'NAME': (
            'django.contrib.auth.password_validation.'
            'MinimumLengthValidator'
        ),
    },
    {
        'NAME': (
            'django.contrib.auth.password_validation.'
            'CommonPasswordValidator'
        ),
    },
    {
        'NAME': (
            'django.contrib.auth.password_validation.'
            'NumericPasswordValidator'
        ),
    },
]


# ==================================================
# INTERNATIONALIZATION
# ==================================================

LANGUAGE_CODE = 'en-us'

TIME_ZONE = 'Asia/Jakarta'

USE_I18N = True

USE_TZ = True


# ==================================================
# STATIC & MEDIA FILES
# ==================================================

STATIC_URL = "/static/"

STATIC_ROOT = BASE_DIR / "staticfiles"

MEDIA_URL = "/media/"

MEDIA_ROOT = BASE_DIR / "media"

PUBLIC_BASE_URL = os.getenv("PUBLIC_BASE_URL", "")


# ==================================================
# EMAIL
# ==================================================

EMAIL_BACKEND = os.getenv(
    "EMAIL_BACKEND",
    (
        "django.core.mail.backends.console.EmailBackend"
        if DEBUG
        else "django.core.mail.backends.smtp.EmailBackend"
    ),
)

EMAIL_HOST = os.getenv("EMAIL_HOST", "localhost")
EMAIL_PORT = int(os.getenv("EMAIL_PORT", "587"))
EMAIL_HOST_USER = os.getenv("EMAIL_HOST_USER", "")
EMAIL_HOST_PASSWORD = os.getenv("EMAIL_HOST_PASSWORD", "")
EMAIL_USE_TLS = os.getenv("EMAIL_USE_TLS", "True").lower() == "true"
EMAIL_USE_SSL = os.getenv("EMAIL_USE_SSL", "False").lower() == "true"
EMAIL_TIMEOUT = int(os.getenv("EMAIL_TIMEOUT", "10"))
DEFAULT_FROM_EMAIL = os.getenv("DEFAULT_FROM_EMAIL", "no-reply@masjidal-falah.local")
SERVER_EMAIL = os.getenv("SERVER_EMAIL", DEFAULT_FROM_EMAIL)


# ==================================================
# LOGGING
# ==================================================

LOG_LEVEL = os.getenv("DJANGO_LOG_LEVEL", "INFO").upper()
LOG_DIR = BASE_DIR / "logs"


def _buat_logging():
    formatters = {
        "verbose": {
            "format": "{asctime} {levelname} {name}: {message}",
            "style": "{",
        },
        "simple": {
            "format": "{levelname} {name}: {message}",
            "style": "{",
        },
    }
    handlers = {
        "console": {
            "class": "logging.StreamHandler",
            "formatter": "simple" if DEBUG else "verbose",
        },
    }
    active_handlers = ["console"]
    if not DEBUG:
        LOG_DIR.mkdir(parents=True, exist_ok=True)
        handlers["file"] = {
            "class": "logging.handlers.RotatingFileHandler",
            "filename": str(LOG_DIR / "django.log"),
            "maxBytes": 5 * 1024 * 1024,
            "backupCount": 3,
            "formatter": "verbose",
        }
        active_handlers.append("file")

    return {
        "version": 1,
        "disable_existing_loggers": False,
        "formatters": formatters,
        "handlers": handlers,
        "root": {"handlers": active_handlers, "level": LOG_LEVEL},
        "loggers": {
            "django": {
                "handlers": active_handlers,
                "level": LOG_LEVEL,
                "propagate": False,
            },
            "django.request": {
                "handlers": active_handlers,
                "level": "ERROR",
                "propagate": False,
            },
            "portal": {
                "handlers": active_handlers,
                "level": LOG_LEVEL,
                "propagate": False,
            },
        },
    }


LOGGING = _buat_logging()


# ==================================================
# STORAGE
# ==================================================

USE_S3 = bool(os.environ.get("AWS_STORAGE_BUCKET_NAME"))

STORAGES = {
    "default": {
        "BACKEND": "django.core.files.storage.FileSystemStorage"
    },
    "staticfiles": {
        "BACKEND": (
            "django.contrib.staticfiles.storage.StaticFilesStorage"
            if DEBUG
            else "whitenoise.storage.CompressedManifestStaticFilesStorage"
        )
    },
}

if USE_S3:
    STORAGES["default"] = {
        "BACKEND": "storages.backends.s3.S3Storage"
    }

    AWS_ACCESS_KEY_ID = os.environ["AWS_ACCESS_KEY_ID"]
    AWS_SECRET_ACCESS_KEY = os.environ["AWS_SECRET_ACCESS_KEY"]
    AWS_STORAGE_BUCKET_NAME = os.environ["AWS_STORAGE_BUCKET_NAME"]
    AWS_S3_ENDPOINT_URL = os.environ.get("AWS_S3_ENDPOINT_URL") or None
    AWS_S3_REGION_NAME = os.environ.get("AWS_S3_REGION_NAME") or None
    AWS_S3_CUSTOM_DOMAIN = os.environ.get("AWS_S3_CUSTOM_DOMAIN") or None
    AWS_QUERYSTRING_AUTH = False
    AWS_DEFAULT_ACL = None
    AWS_S3_FILE_OVERWRITE = False


# ==================================================
# WHATSAPP API
# ==================================================

WHATSAPP_NOMOR = os.getenv(
    "WHATSAPP_NOMOR",
    "6281234567890"
)

WHATSAPP_LABEL = os.getenv(
    "WHATSAPP_LABEL",
    "Sekretariat & Layanan Jamaah Masjid"
)

WHATSAPP_PESAN_AWAL = os.getenv(
    "WHATSAPP_PESAN_AWAL",
    "Assalamu'alaikum warahmatullahi wabarakatuh, "
    "saya ingin bertanya terkait kegiatan/layanan masjid."
)


# ==================================================
# JADWAL SHALAT API
# ==================================================

MASJID_LOKASI_NAMA = os.getenv(
    "MASJID_LOKASI_NAMA",
    "Surakarta"
)

MASJID_LINTANG = float(
    os.getenv("MASJID_LINTANG", "-7.5755")
)

MASJID_BUJUR = float(
    os.getenv("MASJID_BUJUR", "110.8243")
)

MASJID_ZONA_WAKTU = int(
    os.getenv("MASJID_ZONA_WAKTU", "7")
)

JADWAL_SHALAT_API_URL = os.getenv(
    "JADWAL_SHALAT_API_URL",
    ""
)

JADWAL_SHALAT_API_KEY = os.getenv(
    "JADWAL_SHALAT_API_KEY",
    ""
)


# ==================================================
# KHGT MUHAMMADIYAH API
# ==================================================

KHGT_API_URL = os.getenv("KHGT_API_URL", "")

KHGT_API_KEY = os.getenv("KHGT_API_KEY", "")

KHGT_STANDAR_LABEL = os.getenv(
    "KHGT_STANDAR_LABEL",
    "KHGT - Majelis Tarjih & Tajdid PP Muhammadiyah"
)


# ==================================================
# CHATHPT API
# ==================================================

CHATHPT_API_URL = os.getenv("CHATHPT_API_URL", "")

CHATHPT_API_KEY = os.getenv("CHATHPT_API_KEY", "")

CHATHPT_TIMEOUT_DETIK = int(
    os.getenv("CHATHPT_TIMEOUT_DETIK", "15")
)
