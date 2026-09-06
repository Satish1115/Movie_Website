# Netflix Clone Web App 🍿

A modern, fully functional Netflix clone built with React, Vite, and Firebase. It features user authentication, a movie player, search functionality, and a personalized watchlist.

## 🚀 Features

- **User Authentication:** Sign up, log in, and reset passwords using Firebase Auth (Email/Password & Google Login).
- **Movie Database:** Browse and search for your favorite movies.
- **My List:** Add and remove movies from your personal watchlist.
- **Video Player:** Watch movie trailers directly in the app.
- **Responsive UI:** A sleek, dark-themed user interface inspired by Netflix.

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite, React Router DOM
- **Backend/Services:** Firebase (Authentication, Firestore Database, Hosting)
- **Styling:** CSS (Netflix aesthetic)
- **Notifications:** React Toastify

## 📦 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

- [Node.js](https://nodejs.org/) installed (v18 or higher recommended)
- A [Firebase](https://firebase.google.com/) project for authentication and database services.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Satish1115/Movie_Website.git
   cd Movie_Website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy the `.env.example` file and rename it to `.env`.
   - Fill in your Firebase configuration keys:
     ```env
     VITE_FIREBASE_API_KEY="your_api_key_here"
     VITE_FIREBASE_AUTH_DOMAIN="your_project_id.firebaseapp.com"
     VITE_FIREBASE_PROJECT_ID="your_project_id"
     VITE_FIREBASE_STORAGE_BUCKET="your_project_id.appspot.com"
     VITE_FIREBASE_MESSAGING_SENDER_ID="your_messaging_sender_id"
     VITE_FIREBASE_APP_ID="your_app_id"
     ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the app or add new features, please follow these steps:
1. Fork the repository.
2. Create a new feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'feat: add amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.
