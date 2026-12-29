from rest_framework.pagination import PageNumberPagination


class PortalPagination(PageNumberPagination):
    """Paginasi standar seluruh endpoint daftar.

    Mendukung ``?page=<n>&page_size=<n>`` dengan batas maksimum 100 item.
    """

    page_size = 10
    page_size_query_param = "page_size"
    max_page_size = 100
