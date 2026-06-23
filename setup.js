const fs = require('fs');

// Define folders
const folders = [
  'backend/config',
  'backend/models',
  'backend/controllers',
  'backend/routes',
  'backend/middleware',
  'backend/utils',
  'frontend/public',
  'frontend/src/components',
  'frontend/src/pages',
  'frontend/src/styles',
  'frontend/src/services'
];

// Define files
const files = [
  'backend/server.js',
  'backend/config/db.js',
  'backend/models/User.js',
  'backend/models/HealthRecord.js',
  'backend/models/Appointment.js',
  'backend/controllers/authController.js',
  'backend/controllers/recordController.js',
  'backend/controllers/appointmentController.js',
  'backend/routes/authRoutes.js',
  'backend/routes/recordRoutes.js',
  'backend/routes/appointmentRoutes.js',
  'backend/middleware/authMiddleware.js',
  'backend/utils/validators.js',
  'frontend/public/index.html',
  'frontend/src/App.js',
  'frontend/src/index.js',
  'frontend/src/components/Navbar.js',
  'frontend/src/components/Footer.js',
  'frontend/src/components/Dashboard.js',
  'frontend/src/pages/Login.js',
  'frontend/src/pages/Register.js',
  'frontend/src/pages/Profile.js',
  'frontend/src/pages/Appointments.js',
  'frontend/src/styles/App.css',
  'frontend/src/styles/Dashboard.css',
  'frontend/src/services/api.js',
  '.env',
  'package.json',
  'README.md'
];

// Create folders
folders.forEach(function(folder) {
  fs.mkdirSync(folder, { recursive: true });
});

// Create files
files.forEach(function(file) {
  fs.writeFileSync(file, '', 'utf8');
});

console.log("✅ Health Hub folder structure created successfully!");

