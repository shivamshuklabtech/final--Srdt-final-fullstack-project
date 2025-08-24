# QuotePostProject v3 - Fixed frontend (auto-login & direct posting)

Quick start:
1) Backend
```
cd quotepostbackend
python -m venv venv
# activate venv
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
2) Frontend
```
cd quotepostfrontend
npm install
npm run dev
```
Open http://localhost:5173/

Notes:
- Signup auto-logs-in the user and stores JWT in localStorage; after signup you may post quotes directly on the page.
- Postman still works: use login to get an access token and POST /api/quotes/ with Authorization: Bearer <token>.
