# Predicta Care - Smart Hospital Management System

Full-stack hospital management system with MongoDB Atlas integration.

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account (already configured)
- npm or yarn

## 🚀 Step-by-Step Setup

### Step 1: Extract the Project

Extract the `predicta-care.zip` file to your desired location:
```bash
cd predicta-care
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- Express.js (backend framework)
- Mongoose 9.4 (MongoDB ODM)
- JWT (authentication)
- CORS (cross-origin requests)
- dotenv (environment variables)

### Step 3: Configure Environment Variables

The `.env` file is already configured with your MongoDB credentials:

```env
PORT=5000
MONGO_URI=mongodb+srv://predictaAdmin:Jainmedha%4055@predicta-care.4nftxwj.mongodb.net/predicta-care?retryWrites=true&w=majority&appName=predicta-care
JWT_SECRET=predictacare_secret_key_2025
NODE_ENV=development
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

**⚠️ IMPORTANT: Whitelist Your IP in MongoDB Atlas**

1. Go to https://cloud.mongodb.com/
2. Select your **predicta-care** cluster
3. Click **Network Access** in the left sidebar
4. Click **Add IP Address**
5. Click **Allow Access from Anywhere** (or add your specific IP)
6. Wait 1-2 minutes for changes to take effect

### Step 4: Seed the Database

Populate MongoDB with initial hospitals and doctors:

```bash
npm run seed
```

Expected output:
```
✅ 5 hospitals seeded
✅ 5 doctors seeded

🔐 DOCTOR LOGIN CREDENTIALS
Doctor ID: DOC-1001 | Password: doc1001@secure
Doctor ID: DOC-1002 | Password: doc1002@secure
...
```

### Step 5: Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

You should see:
```
🚀 Server running on http://localhost:5000
📁 Static files served from: /public
✅ MongoDB Connected Successfully!
📊 Database: predicta-care
```

### Step 6: Access the Application

Open your browser and go to:

| URL | Description |
|-----|-------------|
| http://localhost:5000 | Main website (index.html) |
| http://localhost:5000/login.html | Patient login |
| http://localhost:5000/admin-login.html | Admin dashboard login |
| http://localhost:5000/doctor-login.html | Doctor portal login |
| http://localhost:5000/book-appointment.html | Book doctor appointment |
| http://localhost:5000/book-resources.html | Book beds/oxygen |
| http://localhost:5000/bed-availability.html | Check bed availability |
| http://localhost:5000/oxygen-availability.html | Check oxygen availability |

### Step 7: Test the API

Health check endpoint:
```bash
curl http://localhost:5000/api/health
```

Response:
```json
{
  "ok": true,
  "message": "Server is running",
  "timestamp": "2025-01-15T10:30:00.000Z",
  "mongodb": "connected"
}
```

## 🔐 Login Credentials

### Admin Login
- **Username:** `admin`
- **Password:** `admin123`

Alternative admin accounts:
- `ashwini@gmail.com` / `Ashwini2025`
- `artemis@gmail.com` / `Artemis2025`
- `nicdelhi@gmail.com` / `Gunupur2025`

### Doctor Login
| Doctor ID | Name | Password |
|-----------|------|----------|
| DOC-1001 | Dr. Arjun Sharma | doc1001@secure |
| DOC-1002 | Dr. Priya Nair | doc1002@secure |
| DOC-1003 | Dr. Rahul Mehta | doc1003@secure |
| DOC-1004 | Dr. Ananya Singh | doc1004@secure |
| DOC-1005 | Dr. Vikram Patel | doc1005@secure |

## 📁 Project Structure

```
predicta-care/
├── .env                    # Environment variables
├── server.js               # Main server file
├── package.json            # Dependencies
├── README.md               # This file
├── routes/                 # API routes
│   ├── auth.js            # Authentication routes
│   ├── bookings.js        # Bed/oxygen booking routes
│   ├── appointments.js    # Doctor appointment routes
│   └── hospital.js        # Hospital availability routes
├── models/                 # MongoDB models
│   ├── Hospital.js        # Hospital schema
│   ├── Doctor.js          # Doctor schema
│   ├── Booking.js         # Booking schema
│   └── Appointment.js     # Appointment schema
├── public/                 # Frontend HTML files
│   ├── index.html         # Homepage
│   ├── login.html         # Patient login
│   ├── admin-login.html   # Admin login
│   ├── admin-dashboard.html
│   ├── doctor-login.html
│   ├── doctor-dashboard.html
│   ├── book-appointment.html
│   ├── book-resources.html
│   ├── bed-availability.html
│   └── oxygen-availability.html
└── scripts/                # Database scripts
    └── seed-doctors.js    # Seed data script
```

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/doctor-login` | Doctor login |
| POST | `/api/auth/admin-login` | Admin login |
| GET | `/api/auth/doctors` | Get all doctors |

### Bookings (Beds/Oxygen)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings` | Get all bookings |
| PATCH | `/api/bookings/:id` | Update booking status |
| GET | `/api/bookings/stats/all` | Get hospital statistics |

### Appointments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/appointments` | Create appointment |
| GET | `/api/appointments` | Get appointments |
| GET | `/api/appointments/doctor/:id` | Get doctor's appointments |
| PATCH | `/api/appointments/:id` | Update appointment status |

### Hospitals
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/hospitals/availability` | Get all hospitals |
| GET | `/api/hospitals/:name/availability` | Get specific hospital |

## 🛠️ Troubleshooting

### MongoDB Connection Failed
1. Check if IP is whitelisted in MongoDB Atlas
2. Verify MONGO_URI in `.env` file
3. Check internet connection

### Port Already in Use
Change PORT in `.env` file:
```env
PORT=5001
```

### Module Not Found
Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📞 Support

For issues with MongoDB Atlas connection:
1. Visit https://cloud.mongodb.com/
2. Check Network Access settings
3. Verify Database Access users
4. Check Clusters → Connect for correct URI

---
**Predicta Care** - Smart Hospital Management System
