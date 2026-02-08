from django.core.management.base import BaseCommand

from core.models import (
    BlogPost,
    ContactDetail,
    Course,
    HelpService,
    Job,
    RPLGuidance,
)


class Command(BaseCommand):
    help = "Seed the database with dummy data for testing."

    def handle(self, *args, **options):
        if BlogPost.objects.exists():
            self.stdout.write(self.style.WARNING("Dummy data already exists. Skipping."))
            return

        BlogPost.objects.create(
            title="Mastering Skill Pathways",
            content="Learn how to align your strengths with the right training pathway...",
            category="Courses",
            author="Guidance Team",
            image="",
        )
        BlogPost.objects.create(
            title="Soft Skills for Career Growth",
            content="Communication, collaboration, and critical thinking define modern careers...",
            category="Soft Skill",
            author="Career Coach",
            image="",
        )
        BlogPost.objects.create(
            title="Life Coaching for Future Leaders",
            content="Explore mindset strategies that help you stay focused on long-term goals...",
            category="Life Coach",
            author="Guidance Team",
            image="",
        )
        BlogPost.objects.create(
            title="OJT Opportunities for 2026",
            content="Top on-the-job training openings across various industries...",
            category="OJT Opportunity",
            author="Guidance Team",
            image="",
        )

        Course.objects.create(
            name="Advanced Mechanical Technician",
            description="Hands-on program with industry placement.",
            provider="VTA",
            application_link="",
            level="NVQ 4",
        )
        Course.objects.create(
            name="Digital Design Fundamentals",
            description="Foundational design and UI skill development.",
            provider="DTET",
            application_link="",
            level="Certificate",
        )
        Course.objects.create(
            name="Electrical Systems Technician",
            description="Modern electrical system diagnostics and maintenance.",
            provider="NAITA",
            application_link="",
            level="NVQ 5",
        )

        Job.objects.create(
            title="Junior Automation Technician",
            description="Assist in automation line setup and maintenance.",
            requirements="NVQ 4 or equivalent.",
            level="NVQ 4 and 6",
            application_link="",
        )
        Job.objects.create(
            title="Quality Assurance Associate",
            description="Monitor quality metrics and documentation.",
            requirements="NVQ 5 or equivalent.",
            level="NVQ 5 and 6",
            application_link="",
        )
        Job.objects.create(
            title="Graduate Analyst",
            description="Support data insights for operational planning.",
            requirements="Degree in STEM or related field.",
            level="Degree",
            application_link="",
        )

        RPLGuidance.objects.create(
            section="What is RPL",
            content="Recognition of Prior Learning helps validate experience into certifications.",
            resources="Portfolio templates, advisor directory, eligibility checklist.",
        )
        RPLGuidance.objects.create(
            section="Hire Consultant",
            content="Book expert guidance to navigate RPL submissions.",
            resources="Consultation slots available weekly.",
        )

        HelpService.objects.create(
            type="Center Accreditation (For NVQ Courses)",
            description="Support to prepare centers for NVQ accreditation audits.",
            contact_info="Email guidance@coacher.test",
        )
        HelpService.objects.create(
            type="Course Accreditation (NVQ)",
            description="Documentation guidance for course accreditation.",
            contact_info="Call +94 77 000 1111",
        )
        HelpService.objects.create(
            type="Personal Guidance (After A/L)",
            description="Personalized career guidance after A/L examinations.",
            contact_info="Book a session via the portal.",
        )
        HelpService.objects.create(
            type="Personal Guidance (After O/L)",
            description="Explore vocational and academic routes post O/L.",
            contact_info="Email support@coacher.test",
        )
        HelpService.objects.create(
            type="Personal Guidance (Others)",
            description="Custom career planning for all other needs.",
            contact_info="Call +94 11 555 2222",
        )

        ContactDetail.objects.create(
            address="123 Career Avenue, Colombo",
            phone="+94 11 222 3333",
            email="hello@coacher.test",
            social_links={"LinkedIn": "https://example.com", "Facebook": "https://example.com"},
            map_embed_url="",
        )

        self.stdout.write(self.style.SUCCESS("Dummy data seeded successfully."))
