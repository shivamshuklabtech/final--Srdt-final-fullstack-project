# Backend (QuotePoster v3)

## Setup
```bash
cd quotepostbackend
python -m venv venv
# activate venv (Windows: venv\Scripts\activate, macOS/Linux: source venv/bin/activate)
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
API base: http://127.0.0.1:8000/api/
Endpoints:
- POST /api/signup/  (username, password)
- POST /api/login/   (username, password) -> access, refresh
- GET /api/quotes/
- POST /api/quotes/  (requires Bearer token)
