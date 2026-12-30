from django.contrib import admin

from .models import Skill


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "title",
        "owner",
        "level",
        "is_active",
        "created_at",
    )

    list_filter = (
        "level",
        "is_active",
    )

    search_fields = (
        "title",
        "description",
        "owner__username",
    )

    list_select_related = ("owner",)
