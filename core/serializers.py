from rest_framework import serializers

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


class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = "__all__"


class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = "__all__"


class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = "__all__"


class RPLGuidanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = RPLGuidance
        fields = "__all__"


class HelpServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = HelpService
        fields = "__all__"


class ContactDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactDetail
        fields = "__all__"


class NewsletterSignupSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSignup
        fields = "__all__"


class ConsultationRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = ConsultationRequest
        fields = "__all__"


class HelpRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = HelpRequest
        fields = "__all__"


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = "__all__"
