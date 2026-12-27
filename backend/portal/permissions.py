
from rest_framework.permissions import BasePermission


class IsStaffUser(BasePermission):
    """
    Hanya pengguna yang sudah login dan berstatus staf
    yang boleh mengakses fitur pengelolaan.
    """

    message = "Anda tidak memiliki izin untuk mengakses fitur ini."

    def has_permission(self, request, view):
        user = request.user

        return bool(
            user
            and user.is_authenticated
            and user.is_staff
        )
