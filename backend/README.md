# calendly_api — Backend only (Laravel API)

**This repo is the backend only.** The frontend is a separate React app: **calendly_ui**.

- **Backend (this repo):** Laravel PHP API — auth, appointments, availability, public booking. MySQL.
- **Frontend (calendly_ui):** React + Vite — Login, Dashboard, public booking page (`/book/:id`). Talks to this API via `VITE_API_URL`.

## Run backend only

1. **MySQL**: Create database and set `.env`:
   ```bash
   # In MySQL: CREATE DATABASE calendly_api;
   # .env: DB_CONNECTION=mysql, DB_DATABASE=calendly_api, DB_USERNAME=root, DB_PASSWORD=...
   ```

2. **Install and migrate**:
   ```bash
   composer install
   cp .env.example .env
   php artisan key:generate
   php artisan migrate --seed
   ```

3. **Start the API server**:
   ```bash
   php artisan serve
   ```
   API at **http://127.0.0.1:8000**. Use the **calendly_ui** app (separate repo) for the UI.

Seed creates a demo host (`host@example.com` / `password`) and one appointment (ID 1) with slots for tomorrow.

## API Endpoints

### Public Booking (no auth required)

- `GET /api/slots?date=YYYY-MM-DD` — returns slots for that date with availability status
  - Response: `{ "slots": [{ "id", "time", "available", "appointment_id" }] }`
- `POST /api/bookings` — creates a new booking
  - Body: `{ "date": "YYYY-MM-DD", "slotId": "string", "time": "h:i A", "name": "string", "email": "string" }`
  - Response: `{ "message", "booking": { "id", "date", "time", "name", "email" } }`

### Admin Routes (no auth for simplicity)

- `GET /api/admin/availability` — returns all availability schedules
  - Response: `{ "availability": [...] }`
- `POST /api/admin/availability` — create/update availability
  - Body: `{ "dayOfWeek": 0-6, "startTime": "H:i", "endTime": "H:i" }`
  - Response: `{ "message", "availability" }`
