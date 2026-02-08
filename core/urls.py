from rest_framework.routers import DefaultRouter

from .views import (
    BlogPostViewSet,
    ConsultationRequestViewSet,
    ContactDetailViewSet,
    ContactMessageViewSet,
    CourseViewSet,
    HelpRequestViewSet,
    HelpServiceViewSet,
    JobViewSet,
    NewsletterSignupViewSet,
    RPLGuidanceViewSet,
)

router = DefaultRouter()
router.register("blogs", BlogPostViewSet)
router.register("courses", CourseViewSet)
router.register("jobs", JobViewSet)
router.register("rpl-guidance", RPLGuidanceViewSet)
router.register("help-services", HelpServiceViewSet)
router.register("contact-details", ContactDetailViewSet)
router.register("newsletter", NewsletterSignupViewSet)
router.register("consultations", ConsultationRequestViewSet)
router.register("help-requests", HelpRequestViewSet)
router.register("contact-messages", ContactMessageViewSet)

urlpatterns = router.urls
