from rest_framework import serializers

from .models import Skill


class SkillSerializer(serializers.ModelSerializer):
    owner = serializers.CharField(
        source="owner.username",
        read_only=True,
    )

    isActive = serializers.BooleanField(
        source="is_active",
        required=False,
    )

    class Meta:
        model = Skill

        fields = [
            "id",
            "title",
            "description",
            "owner",
            "level",
            "isActive",
        ]

        read_only_fields = [
            "id",
            "owner",
        ]

    def validate_title(self, value):
        value = value.strip()

        if len(value) < 3:
            raise serializers.ValidationError(
                "Title must be at least 3 characters."
            )

        return value

    def validate_description(self, value):
        value = value.strip()

        if len(value) < 10:
            raise serializers.ValidationError(
                "Description must be at least 10 characters."
            )

        return value
