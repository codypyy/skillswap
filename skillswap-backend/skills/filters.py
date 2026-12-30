import django_filters

from .models import Skill


class SkillFilter(django_filters.FilterSet):
    isActive = django_filters.BooleanFilter(
        field_name="is_active"
    )

    class Meta:
        model = Skill

        fields = [
            "level",
            "isActive",
        ]
