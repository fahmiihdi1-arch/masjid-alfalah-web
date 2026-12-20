from rest_framework.permissions import BasePermission

class IsStaffUser(BasePermission):
    """Hanya pengguna yang login dan berstatus staf (is_staff=True)."""

    message = "Hanya pengurus (staf) yang boleh mengakses."

    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and user.is_staff)