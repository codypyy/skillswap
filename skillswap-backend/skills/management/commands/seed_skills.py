from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.db import transaction

from skills.models import Skill, SkillLevel


User = get_user_model()


class Command(BaseCommand):
    help = "Create sample SkillSwap data"

    @transaction.atomic
    def handle(self, *args, **options):
        sample_data = [
            ("ali", "Python", SkillLevel.ADVANCED),
            ("ali", "Django", SkillLevel.ADVANCED),
            ("sara", "Photoshop", SkillLevel.BEGINNER),
            ("sara", "UI Design", SkillLevel.INTERMEDIATE),
            ("reza", "React", SkillLevel.INTERMEDIATE),
            ("reza", "JavaScript", SkillLevel.ADVANCED),
            ("mina", "English", SkillLevel.ADVANCED),
            ("mina", "Photography", SkillLevel.BEGINNER),
        ]

        for username, title, level in sample_data:
            user, created = User.objects.get_or_create(
                username=username
            )

            if created:
                user.set_unusable_password()
                user.save(update_fields=["password"])

            Skill.objects.get_or_create(
                owner=user,
                title=title,
                defaults={
                    "description": f"Learn {title} with me.",
                    "level": level,
                    "is_active": True,
                },
            )

        self.stdout.write(
            self.style.SUCCESS(
                "Sample data created successfully."
            )
        )