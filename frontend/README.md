# Calendly UI - Frontend

React + TypeScript + Vite frontend for the appointment scheduling system. This connects to the Laravel backend API (`calendly_api`).

## Features

- **Book Appointments**: Select date and time, enter details to book
- **Manage Availability**: Admin interface to set weekly availability schedules
- **Real-time Slot Loading**: Fetches available slots from the backend API

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment**:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` if your backend runs on a different URL:
   ```
   VITE_API_URL=http://127.0.0.1:8000
   ```

3. **Start the dev server**:
   ```bash
   npm run dev
   ```
   The app will be available at **http://localhost:5173**

## Build for Production

```bash
npm run build
```

## Project Structure

- `app/` - Next.js-style app entry point
- `components/` - React components
  - `BookingContainer.tsx` - Main booking flow
  - `AdminContainer.tsx` - Availability management
  - `DatePicker.tsx` - Calendar date selection
  - `TimeSlots.tsx` - Time slot grid
  - `BookingForm.tsx` - User details form
- `components/ui/` - shadcn/ui components

## API Integration

The frontend communicates with the Laravel backend via these endpoints:

- `GET /api/slots?date=YYYY-MM-DD` - Fetch available time slots
- `POST /api/bookings` - Create a booking
- `GET /api/admin/availability` - Get admin availability
- `POST /api/admin/availability` - Set admin availability

Configured via `VITE_API_URL` environment variable.
