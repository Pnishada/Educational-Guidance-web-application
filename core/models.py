from django.db import models


class BlogPost(models.Model):
	CATEGORY_CHOICES = [
		("Courses", "Courses"),
		("Soft Skill", "Soft Skill"),
		("Life Coach", "Life Coach"),
		("OJT Opportunity", "OJT Opportunity"),
	]

	title = models.CharField(max_length=200)
	content = models.TextField()
	category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
	author = models.CharField(max_length=120)
	date = models.DateTimeField(auto_now_add=True)
	image = models.URLField(blank=True)

	def __str__(self) -> str:
		return self.title


class Course(models.Model):
	PROVIDER_CHOICES = [
		("VTA", "VTA"),
		("DTET", "DTET"),
		("NAITA", "NAITA"),
		("NYSC", "NYSC"),
		("Other", "Other"),
	]

	name = models.CharField(max_length=200)
	description = models.TextField()
	provider = models.CharField(max_length=50, choices=PROVIDER_CHOICES)
	application_link = models.URLField(blank=True)
	level = models.CharField(max_length=100)

	def __str__(self) -> str:
		return self.name


class Job(models.Model):
	LEVEL_CHOICES = [
		("NVQ 4 and 6", "NVQ 4 and 6"),
		("NVQ 5 and 6", "NVQ 5 and 6"),
		("Degree", "Degree"),
	]

	title = models.CharField(max_length=200)
	description = models.TextField()
	requirements = models.TextField()
	level = models.CharField(max_length=50, choices=LEVEL_CHOICES)
	application_link = models.URLField(blank=True)

	def __str__(self) -> str:
		return self.title


class RPLGuidance(models.Model):
	SECTION_CHOICES = [
		("What is RPL", "What is RPL"),
		("Hire Consultant", "Hire Consultant"),
	]

	section = models.CharField(max_length=50, choices=SECTION_CHOICES)
	content = models.TextField()
	resources = models.TextField(blank=True)

	def __str__(self) -> str:
		return self.section


class HelpService(models.Model):
	TYPE_CHOICES = [
		("Center Accreditation (For NVQ Courses)", "Center Accreditation (For NVQ Courses)"),
		("Course Accreditation (NVQ)", "Course Accreditation (NVQ)"),
		("Personal Guidance (After A/L)", "Personal Guidance (After A/L)"),
		("Personal Guidance (After O/L)", "Personal Guidance (After O/L)"),
		("Personal Guidance (Others)", "Personal Guidance (Others)"),
	]

	type = models.CharField(max_length=120, choices=TYPE_CHOICES)
	description = models.TextField()
	contact_info = models.TextField()

	def __str__(self) -> str:
		return self.type


class ContactDetail(models.Model):
	address = models.TextField()
	phone = models.CharField(max_length=50)
	email = models.EmailField()
	social_links = models.JSONField(blank=True, default=dict)
	map_embed_url = models.URLField(blank=True)

	def __str__(self) -> str:
		return self.email


class NewsletterSignup(models.Model):
	email = models.EmailField()
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self) -> str:
		return self.email


class ConsultationRequest(models.Model):
	name = models.CharField(max_length=120)
	email = models.EmailField()
	phone = models.CharField(max_length=50, blank=True)
	message = models.TextField()
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self) -> str:
		return f"{self.name} - {self.email}"


class HelpRequest(models.Model):
	service_type = models.CharField(max_length=120, choices=HelpService.TYPE_CHOICES)
	name = models.CharField(max_length=120)
	email = models.EmailField()
	phone = models.CharField(max_length=50, blank=True)
	message = models.TextField()
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self) -> str:
		return f"{self.service_type} - {self.email}"


class ContactMessage(models.Model):
	name = models.CharField(max_length=120)
	email = models.EmailField()
	subject = models.CharField(max_length=200)
	message = models.TextField()
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self) -> str:
		return f"{self.subject} - {self.email}"
