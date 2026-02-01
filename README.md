# 🗓️ Calendly Clone

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Online-green)](https://muthukannangp.github.io/calendly-clone/)
[![GitHub stars](https://img.shields.io/github/stars/MuthukannanP/calendly-clone.svg?style=social&label=Star)](https://github.com/MuthukannanP/calendly-clone)

A full-stack appointment scheduling application built with Laravel (backend) and React (frontend).

## 🌟 Live Demo

**👉 Try it now:** https://muthukannangp.github.io/calendly-clone/

> **Note**: The frontend is deployed on GitHub Pages. For full functionality, run the backend locally following the setup instructions below.

## ✨ Features

- 📅 **Date & Time Selection** - Intuitive calendar with available time slots
- 📝 **Appointment Booking** - Simple booking form with email confirmation
- ⚙️ **Admin Dashboard** - Manage weekly availability schedules
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- 🎨 **Modern UI** - Built with shadcn/ui components and Tailwind CSS

## 🏗️ Architecture

```
calendly-clone/
├── backend/          # Laravel PHP API
│   ├── app/          # Controllers, Models, etc.
│   ├── database/     # Migrations & Seeders
│   └── routes/       # API routes
├── frontend/         # React TypeScript App
│   ├── components/   # React components
│   ├── app/         # App pages
│   └── lib/         # Utilities
└── README.md        # This file
```

## 🚀 Quick Start

### Prerequisites

- PHP 8+ and Composer
- Node.js 18+ and npm
- MySQL database

### 1. Backend Setup

```bash
cd backend

# Install dependencies
composer install

# Configure environment
cp .env.example .env
php artisan key:generate

# Setup database
# 1. Create MySQL database: calendly_clone
# 2. Update .env with your database credentials

# Run migrations and seeders
php artisan migrate --seed

# Start the API server
php artisan serve
```

Backend runs at **http://127.0.0.1:8000**

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env if backend runs on different URL:
# VITE_API_URL=http://127.0.0.1:8000

# Start the dev server
npm run dev
```

Frontend runs at **http://localhost:5173**

## 📱 Usage

### For Users (Booking Appointments)
1. Open the app in your browser
2. Select your preferred date
3. Choose an available time slot
4. Enter your name and email
5. Confirm your booking

### For Admins (Managing Availability)
1. Switch to "Manage Availability" tab
2. Select a day of the week
3. Set your available hours (start and end time)
4. Save your schedule

## 🛠️ Tech Stack

### Backend
- **Framework**: Laravel 11
- **Database**: MySQL
- **Language**: PHP 8+
- **API**: RESTful endpoints

### Frontend
- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## 📡 API Endpoints

### Public Booking (no auth required)
- `GET /api/slots?date=YYYY-MM-DD` - Get available slots for date
- `POST /api/bookings` - Create booking

### Admin Routes
- `GET /api/admin/availability` - Get availability rules
- `POST /api/admin/availability` - Set availability

## 🗄️ Database Schema

- **users** - Admin and guest users
- **appointments** - Appointment records
- **time_slots** - Individual time slots with booking status
- **availabilities** - Weekly availability rules

## 🔐 Default Credentials

- **Admin**: admin@calendly.com / password
- **Demo Host**: host@example.com / password

## 🌟 Demo

[Live Demo Coming Soon] - Deploy to Vercel/Netlify

## 🤝 Contributing

1. Fork this repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by Calendly's appointment scheduling system
- Built with modern web technologies
- UI components from [shadcn/ui](https://ui.shadcn.com/)

---

**⭐ Star this repository if it helped you!**
