from django_filters.rest_framework import (
    DjangoFilterBackend,
)

from rest_framework.filters import (
    SearchFilter,
    OrderingFilter,
)

from rest_framework.viewsets import ModelViewSet

from rest_framework.permissions import (
    IsAuthenticatedOrReadOnly,
)

from .models import Skill
from .serializers import SkillSerializer
from .permissions import IsOwnerOrReadOnly
from .filters import SkillFilter
from .pagination import SkillPagination


class SkillViewSet(ModelViewSet):
    queryset = Skill.objects.select_related("owner")

    serializer_class = SkillSerializer

    permission_classes = [
        IsAuthenticatedOrReadOnly,
        IsOwnerOrReadOnly,
    ]

    pagination_class = SkillPagination

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter,
    ]

    filterset_class = SkillFilter

    search_fields = [
        "title",
        "description",
        "owner__username",
    ]

    ordering_fields = [
        "title",
        "created_at",
    ]

    ordering = [
        "-created_at",
        "-id",
    ]

    def perform_create(self, serializer):
        serializer.save(
            owner=self.request.user
        )
