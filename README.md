# 🏛️ CivicConnect - Civic Issue Reporting App

A comprehensive mobile application for reporting and tracking civic issues in your community. Built with React Native, Expo, and Firebase, featuring a modern, user-friendly interface for citizens to report problems and track their resolution.

## ✨ Features

### 🔐 Authentication
- **Firebase Authentication** - Secure sign-in/sign-up with email
- **User Profiles** - Personal profiles with issue tracking
- **Session Management** - Persistent login with secure token storage

### 📱 Core Functionality
- **Issue Reporting** - Report civic issues with photos, descriptions, and location
- **Real-time Feed** - View community issues with live updates
- **Issue Details** - Detailed view with comments, upvotes, and status tracking
- **Location Services** - GPS-based location detection and mapping
- **Image Upload** - Camera and gallery integration for issue photos

### 🎯 Issue Management
- **Priority Levels** - Urgent vs Less Urgent categorization
- **Status Tracking** - Pending, In Progress, Resolved status updates
- **Upvoting System** - Community-driven issue prioritization
- **Comments & Discussions** - Interactive commenting system
- **My Issues** - Personal dashboard for tracking submitted issues

### 🎨 Modern UI/UX
- **Clean Design** - Modern, minimal interface with civic theme
- **Responsive Layout** - Optimized for mobile devices
- **Smooth Animations** - Fluid transitions and interactions
- **Dark/Light Theme** - Adaptive theming support
- **Accessibility** - Screen reader and accessibility features

## 🛠️ Tech Stack

### Frontend (Mobile App)
- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tools
- **React Navigation** - Navigation library (Stack + Bottom Tabs)
- **Firebase SDK** - Authentication, Firestore, Storage
- **Expo SDK** - Camera, Location, ImagePicker
- **TypeScript** - Type-safe development

### Backend (API Server)
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Firebase Admin** - Server-side Firebase integration
- **JWT** - Token-based authentication

### Services
- **Firebase Authentication** - User management
- **Firebase Firestore** - Real-time database
- **Firebase Storage** - Image and file storage
- **Firebase Analytics** - Usage analytics

## 📁 Project Structure

```
civic_issue/
├── civic-app/                 # React Native/Expo frontend
│   ├── app/                   # App router pages
│   │   ├── (tabs)/           # Tab navigation screens
│   │   │   ├── index.tsx     # Feed screen
│   │   │   ├── report.tsx    # Report issue screen
│   │   │   └── profile.tsx   # Profile screen
│   │   ├── _layout.tsx       # Root layout
│   │   └── issue-details.tsx # Issue details screen
│   ├── components/           # Reusable components
│   ├── contexts/            # React contexts
│   │   └── AuthContext.tsx  # Authentication context
│   ├── config/              # Configuration files
│   │   └── firebase.ts      # Firebase configuration
│   ├── screens/             # Screen components
│   │   └── AuthScreen.tsx   # Authentication screen
│   └── package.json         # Frontend dependencies
├── backend/                  # Node.js backend API
│   ├── models/              # Database models
│   │   ├── User.js          # User model
│   │   ├── Issue.js         # Issue model
│   │   └── Comment.js       # Comment model
│   ├── routes/              # API routes
│   │   ├── auth.js          # Authentication routes
│   │   ├── issues.js        # Issue management routes
│   │   ├── comments.js      # Comment routes
│   │   └── users.js         # User management routes
│   ├── server.js            # Main server file
│   ├── package.json         # Backend dependencies
│   └── README.md            # Backend documentation
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- MongoDB (local or Atlas)
- Firebase project

### Frontend Setup

1. **Navigate to the frontend directory:**
```bash
cd civic-app
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure Firebase:**
   - Update `config/firebase.ts` with your Firebase configuration
   - Enable Authentication, Firestore, and Storage in Firebase Console

4. **Start the development server:**
```bash
npm start
```

5. **Run on device/simulator:**
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

### Backend Setup

1. **Navigate to the backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
# Create .env file with your configuration
PORT=3000
MONGODB_URI=mongodb://localhost:27017/civic-issues
JWT_SECRET=your-super-secret-jwt-key-here
FIREBASE_PROJECT_ID=your-firebase-project-id
# ... other Firebase config
```

4. **Start MongoDB service**

5. **Run the backend server:**
```bash
# Development
npm run dev

# Production
npm start
```

## 📱 App Screens

### 1. Authentication Screen
- Clean sign-in/sign-up interface
- Email and password authentication
- Form validation and error handling
- Modern civic-themed design

### 2. Feed Screen (Home)
- List of community issues
- Real-time updates
- Pull-to-refresh functionality
- Issue cards with images, status, and location
- Filter and search capabilities

### 3. Report Issue Screen
- Issue title and description input
- Priority level selection (Urgent/Less Urgent)
- Photo capture/upload (camera or gallery)
- GPS location detection
- Form validation and submission

### 4. Issue Details Screen
- Full issue information
- Large image display
- Status and category badges
- Upvote functionality
- Comments section with replies
- Share functionality

### 5. Profile Screen
- User information and statistics
- Personal issue tracking
- Issue status overview
- Logout functionality

## 🔧 Configuration

### Firebase Setup
1. Create a new Firebase project
2. Enable Authentication (Email/Password)
3. Create Firestore database
4. Enable Storage
5. Add your app to the project
6. Download configuration and update `config/firebase.ts`

### Environment Variables
Create a `.env` file in the backend directory:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/civic-issues
JWT_SECRET=your-super-secret-jwt-key-here
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_PRIVATE_KEY_ID=your-private-key-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour-private-key-here\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your-client-id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
```

## 🎨 Design System

### Color Palette
- **Primary Blue**: #1e40af (Municipal theme)
- **Success Green**: #10b981 (Resolved issues)
- **Warning Orange**: #f59e0b (In Progress)
- **Error Red**: #ef4444 (Urgent issues)
- **Neutral Gray**: #6b7280 (Pending/Default)

### Typography
- **Headers**: Bold, 24px
- **Body**: Regular, 16px
- **Captions**: Medium, 14px
- **Labels**: Semi-bold, 12px

### Components
- Rounded corners (8-12px)
- Subtle shadows
- Consistent spacing (8px grid)
- Touch-friendly buttons (44px minimum)

## 🔒 Security Features

- Firebase Authentication
- JWT token validation
- Input sanitization
- Rate limiting
- CORS configuration
- Secure image upload
- Role-based access control

## 📊 Database Schema

### Issues Collection
```javascript
{
  title: String,
  description: String,
  category: "Urgent" | "Less Urgent",
  status: "Pending" | "In Progress" | "Resolved",
  imageUrl: String,
  location: {
    latitude: Number,
    longitude: Number,
    address: String
  },
  reporter: ObjectId,
  upvotes: Number,
  comments: Number,
  createdAt: Date
}
```

### Comments Collection
```javascript
{
  text: String,
  issue: ObjectId,
  author: ObjectId,
  likes: Number,
  createdAt: Date
}
```

## 🚀 Deployment

### Frontend (Expo)
1. Build for production:
```bash
expo build:android
expo build:ios
```

2. Deploy to app stores or use Expo Go for testing

### Backend (Node.js)
1. Deploy to your preferred platform:
   - Heroku
   - AWS EC2
   - Google Cloud Platform
   - DigitalOcean

2. Set up MongoDB Atlas for production database

3. Configure environment variables on your hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Firebase for authentication and database services
- Expo team for the amazing development platform
- React Native community for excellent documentation
- Open source contributors who made this possible

## 📞 Support

For support, email support@civicconnect.app or create an issue in the repository.

---

**Made with ❤️ for better communities**