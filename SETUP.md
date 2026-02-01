# 🚀 Calendly Clone - Setup Guide

This guide will help you set up the Calendly clone application on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have:

- **PHP 8+** with Composer
- **Node.js 18+** with npm  
- **MySQL** database server
- **Git** for version control

## 🗄️ Database Setup

### Using XAMPP/WAMP/MAMP

1. **Start your MySQL server**
2. **Create database**:
   ```sql
   CREATE DATABASE calendly_clone;
   ```
3. **Note your credentials**:
   - Host: localhost (usually)
   - Port: 3306 (usually)
   - Username: root (default)
   - Password: [your MySQL password]

### Using MySQL CLI

```bash
mysql -u root -p
CREATE DATABASE calendly_clone;
EXIT;
```

## 🔧 Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install PHP dependencies**:
   ```bash
   composer install
   ```

3. **Environment configuration**:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Update database settings in `.env`**:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=calendly_clone
   DB_USERNAME=root
   DB_PASSWORD=your_mysql_password
   ```

5. **Run database migrations**:
   ```bash
   php artisan migrate
   ```

6. **Seed the database with demo data**:
   ```bash
   php artisan db:seed
   ```

7. **Start the Laravel server**:
   ```bash
   php artisan serve
   ```

   🎉 **Backend is now running at http://127.0.0.1:8000**

## ⚛️ Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

3. **Environment configuration**:
   ```bash
   cp .env.example .env
   ```

4. **Update API URL in `.env`** (if needed):
   ```env
   VITE_API_URL=http://127.0.0.1:8000
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

   🎉 **Frontend is now running at http://localhost:5173**

## 🧪 Testing the Application

### 1. Open Your Browser
Navigate to **http://localhost:5173**

### 2. Test Booking Flow
- ✅ Select a date from the calendar
- ✅ Choose an available time slot
- ✅ Fill in your name and email
- ✅ Submit the booking form
- ✅ See the success confirmation

### 3. Test Admin Features
- ✅ Click "Manage Availability" tab
- ✅ Select a day of the week
- ✅ Set start and end times
- ✅ Save your availability
- ✅ View your weekly schedule

## 🔍 Troubleshooting

### Common Issues

#### MySQL Connection Errors
```bash
# Check if MySQL is running
netstat -an | findstr :3306

# Reset MySQL data files (XAMPP)
# 1. Stop MySQL in XAMPP
# 2. Delete: C:/xampp/mysql/data/ib_logfile*
# 3. Restart MySQL in XAMPP
```

#### Port Already in Use
```bash
# Check what's using port 8000
netstat -ano | findstr :8000

# Kill the process (replace PID)
taskkill /PID [PID_NUMBER] /F
```

#### CORS Errors
Ensure your frontend URL is in the backend CORS config:
```php
// backend/config/cors.php
'allowed_origins' => ['http://localhost:5173'],
```

#### Build Errors
```bash
# Clear frontend cache
cd frontend
rm -rf node_modules package-lock.json
npm install

# Clear Laravel cache
cd backend
php artisan cache:clear
php artisan config:clear
```

## 🚀 Production Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Upload the 'dist' folder to your hosting provider
```

### Backend (Shared Hosting/VPS)
```bash
cd backend
composer install --optimize-autoloader --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## 📱 Mobile Testing

The application is fully responsive. Test on mobile by:
1. Using browser dev tools (F12 → Toggle device toolbar)
2. Accessing http://localhost:5173 from your mobile device (same WiFi network)

## 🎯 Next Steps

Once everything is running:

1. **Explore the codebase** - Check out the controllers and components
2. **Customize the styling** - Modify Tailwind CSS colors
3. **Add new features** - Email notifications, calendar sync, etc.
4. **Deploy to production** - Share your app with the world!

## 💡 Pro Tips

- **Hot reload**: Both frontend and backend support hot reload during development
- **Database seeding**: Run `php artisan db:seed` anytime to reset demo data
- **Environment variables**: Never commit `.env` files to version control
- **Logs**: Check `backend/storage/logs/laravel.log` for debugging

---

**🎉 Congratulations! Your Calendly clone is now running!**
