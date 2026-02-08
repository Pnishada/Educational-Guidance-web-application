from rest_framework import viewsets

from .models import (
	BlogPost,
	ConsultationRequest,
	ContactDetail,
	ContactMessage,
	Course,
	HelpRequest,
	HelpService,
	Job,
	NewsletterSignup,
	RPLGuidance,
)
from .serializers import (
	BlogPostSerializer,
	ConsultationRequestSerializer,
	ContactDetailSerializer,
	ContactMessageSerializer,
	CourseSerializer,
	HelpRequestSerializer,
	HelpServiceSerializer,
	JobSerializer,
	NewsletterSignupSerializer,
	RPLGuidanceSerializer,
)


class BlogPostViewSet(viewsets.ModelViewSet):
	queryset = BlogPost.objects.all().order_by("-date")
	serializer_class = BlogPostSerializer


class CourseViewSet(viewsets.ModelViewSet):
	queryset = Course.objects.all()
	serializer_class = CourseSerializer


class JobViewSet(viewsets.ModelViewSet):
	queryset = Job.objects.all()
	serializer_class = JobSerializer


class RPLGuidanceViewSet(viewsets.ModelViewSet):
	queryset = RPLGuidance.objects.all()
	serializer_class = RPLGuidanceSerializer


class HelpServiceViewSet(viewsets.ModelViewSet):
	queryset = HelpService.objects.all()
	serializer_class = HelpServiceSerializer


class ContactDetailViewSet(viewsets.ModelViewSet):
	queryset = ContactDetail.objects.all()
	serializer_class = ContactDetailSerializer


class NewsletterSignupViewSet(viewsets.ModelViewSet):
	queryset = NewsletterSignup.objects.all().order_by("-created_at")
	serializer_class = NewsletterSignupSerializer


class ConsultationRequestViewSet(viewsets.ModelViewSet):
	queryset = ConsultationRequest.objects.all().order_by("-created_at")
	serializer_class = ConsultationRequestSerializer


class HelpRequestViewSet(viewsets.ModelViewSet):
	queryset = HelpRequest.objects.all().order_by("-created_at")
	serializer_class = HelpRequestSerializer


class ContactMessageViewSet(viewsets.ModelViewSet):
	queryset = ContactMessage.objects.all().order_by("-created_at")
	serializer_class = ContactMessageSerializer
