from django.contrib import admin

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

admin.site.register(BlogPost)
admin.site.register(Course)
admin.site.register(Job)
admin.site.register(RPLGuidance)
admin.site.register(HelpService)
admin.site.register(ContactDetail)
admin.site.register(NewsletterSignup)
admin.site.register(ConsultationRequest)
admin.site.register(HelpRequest)
admin.site.register(ContactMessage)
