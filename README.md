# Guidance Hub

Full-stack web application for educational and career guidance with a Django REST backend and a React frontend.

## Backend Setup (Django)

1. Create and activate a virtual environment.
2. Install dependencies:
   - `pip install -r requirements.txt`
3. Run migrations:
   - `python manage.py makemigrations`
   - `python manage.py migrate`
4. Create an admin user:
   - `python manage.py createsuperuser`
5. Start the server:
   - `python manage.py runserver`

The API will be available at `http://localhost:8000/api/` and the admin panel at `http://localhost:8000/admin/`.

## Frontend Setup (React)

1. Install dependencies:
   - `cd guidance_frontend`
   - `npm install`
2. Start the development server:
   - `npm start`

The frontend will run at `http://localhost:3000` and proxy API requests to the Django backend.

## Notes

- All content is managed through the Django admin panel.
- Configure contact details, blog posts, courses, and jobs in the admin for dynamic UI updates.
