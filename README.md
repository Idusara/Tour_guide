# 🌍 ExploreNow — Premium Tour Guide & Travel Booking Platform

ExploreNow is a premium, high-end travel-tech web application designed to connect global travelers with certified local expert guides in Sri Lanka. Engineered with the **MERN (MongoDB, Express, React, Node.js)** stack, the platform delivers a visually stunning, responsive, and secure experience for both travelers and platform administrators.

---

## 🎨 Premium Design System

The platform features a custom **Sapphire & Slate Ice Blue** light color palette curated under the professional **60-30-10 UI/UX Design Rule** to evoke trust, hospitality, and luxury.

*   **Primary Canvas (Background - 60%):** `#F4F7FA` (Ice Soft Blue) — Soft, low-contrast, non-glare canvas featuring a fixed scenic watermark background.
*   **Secondary Canvas (Surfaces - 30%):** `#FFFFFF` (Pure White) — Container cards, reviews, input panels, dropdown structures, and form fields to separate layout content cleanly.
*   **Brand Hero (Core Brand - Headings):** `#0B192C` (Midnight Navy) — High-contrast blue-black shade for clean typography, labels, and header text.
*   **Body Copy & Details:** `#475569` (Slate Blue Gray) — Highly readable shade for paragraphs, descriptions, and metadata.
*   **Premium Accent (CTA - 10%):** `#1E40AF` (Royal Sapphire Blue) — Strong primary action buttons, badges, and rating stars.
*   **Interactive Hover State:** `#3B82F6` (Electric Ice Blue) — Micro-interactions, link highlights, and hover transitions.

---

## 🚀 Key Implemented Features

### 1. Dynamic Travel Hero Banner
*   High-resolution interactive banner slider presenting popular locations.
*   Interactive file upload component allowing administrators to upload and rotate custom banners directly from the dashboard.

### 2. Smart Booking & Auto-Destination Mapping
*   Integrated guide selection system.
*   **Auto-mapping:** Selecting a specific travel package automatically routes the traveler to the booking page with the destination pre-filled, reducing user friction.

### 3. Comprehensive Guide Directory & Profile Management
*   Profiles displaying languages spoken (German, French, Russian, Sinhala, Tamil, English), specializations (Culture, Safari, Surfing, Culinary, Trekking), and biography.
*   Dynamic filtering based on language, destination, and specialization.

### 4. Interactive Booking Dashboard
*   Travelers can schedule dates/times, select guides, edit booking details on-the-fly, or cancel bookings.
*   Real-time validation checking.

### 5. Authentic Reviews & Dynamic Q&As
*   Ratings and structured review sections for individual destinations.
*   Dynamic Question & Answer sections styling separate Q&A bubbles with clean Slate border accents.

### 6. Role-Based Security & Routing
*   Dual-account authentication structure (Regular Users and Administrators).
*   State-persisted session handling using JSON Web Tokens (JWT) stored in LocalStorage.
*   Conditional client-side route guards preventing unauthorized dashboard access.

---

## 🛠️ Technology Stack

*   **Frontend:** React.js (Vite configuration), CSS3 (Custom Glassmorphism and Variables), React Router DOM, Axios.
*   **Backend:** Node.js, Express.js REST APIs, Mongoose ODM.
*   **Database:** MongoDB Atlas (Cloud Database).
*   **Authentication:** JWT (JSON Web Tokens) & BCrypt.js password hashing.

---

## 📂 Project Directory Structure

```text
Tour_guide/
├── backend/
│   ├── config/            # Database connection configuration
│   ├── models/            # Mongoose Schemas (User, Booking, Place, Review, Guide)
│   ├── routes/            # REST API Routes (auth, bookings, reviews, guides)
│   ├── seeder.js          # Development database seeding script
│   └── server.js          # Express server entry point
├── frontend/
│   ├── public/            # Assets, icons, and background image directories
│   ├── src/
│   │   ├── components/    # Navbar, Footer, and Route Guard components
│   │   ├── pages/         # Home, Places, PlaceDetail, Booking, TourGuides, Payment, Login, Register, Profile, Admin
│   │   ├── App.jsx        # Routing configuration
│   │   ├── App.css        # Component-level layout styles
│   │   ├── index.css      # Design system variables, buttons, forms, and global resets
│   │   └── main.jsx       # Vite mounting point
```

---

## ⚙️ Installation & Setup Guide

### 1. Prerequisites
Make sure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v16+ recommended)
*   [Git](https://git-scm.com/)
*   [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account

### 2. Clone the Repository
```bash
git clone https://github.com/Idusara/Tour_guide.git
cd Tour_guide
```

### 3. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `backend/` folder:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://admin:xRLfibGWd5Jzy0im@cluster0.ucmx19s.mongodb.net/Tour
   JWT_SECRET=your_super_secret_jwt_key
   ```
4. Run the database seeder to populate default packages, guides, and reviews:
   ```bash
   node seeder.js
   ```
5. Start the backend development server:
   ```bash
   npm start
   ```
   *The server will run on `http://localhost:5000`.*

### 4. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend application will boot up at `http://localhost:5173`.*

---

## 🧪 Verification & Build
To build the frontend project for production deployment, run:
```bash
cd frontend
npm run build
```
The compiled output will be generated inside the `frontend/dist/` directory.
