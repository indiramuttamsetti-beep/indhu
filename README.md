# Indira Portfolio — Premium Developer Portfolio with Admin CMS

A production-ready personal portfolio website with a fully functional admin dashboard built with React, TypeScript, Tailwind CSS, Firebase, and Cloudinary.

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM v6
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Image Uploads**: Cloudinary
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
src/
├── components/
│   ├── common/        # Navbar, Footer
│   ├── layout/        # PublicLayout, AdminLayout
│   └── ui/            # Reusable UI components
├── contexts/          # AuthContext
├── pages/
│   ├── Home/          # Home page
│   ├── About/         # About page
│   ├── Projects/      # Projects page
│   ├── Certificates/  # Certificates page
│   ├── Contact/       # Contact page
│   ├── Resume/        # Resume page
│   └── Admin/         # All admin pages
├── routes/            # ProtectedRoute
├── services/
│   ├── firebase/      # Firestore + Config
│   └── cloudinary/    # Upload utilities
├── styles/            # Global CSS
└── types/             # TypeScript interfaces
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

The Firebase and Cloudinary credentials are pre-filled in `.env`.

### 3. Firebase Setup

#### Create Admin Account
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select project: `portfolio-b6afd`
3. Go to **Authentication → Users → Add user**
4. Create: `indiramuttamsetti@gmail.com` with a strong password

#### Add Admin to Allowlist
1. Go to **Firestore Database**
2. Create collection: `adminAllowlist`
3. Add document with **Document ID = `indiramuttamsetti@gmail.com`**
4. Add field: `email` = `indiramuttamsetti@gmail.com`

#### Deploy Security Rules
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Deploy rules: `firebase deploy --only firestore:rules`

### 4. Cloudinary Setup

Your Cloudinary credentials are pre-configured:
- Cloud Name: `zs7e7v6e`
- Upload Preset: `portfolio`

Ensure the upload preset exists and is set to **Unsigned** in your Cloudinary dashboard.

### 5. Run Development Server

```bash
npm run dev
```

App runs at: `http://localhost:5173`

### 6. Build for Production

```bash
npm run build
```

## 🔐 Admin Access

- URL: `http://localhost:5173/admin`
- Email: `indiramuttamsetti@gmail.com`
- Password: Set via Firebase Console (do not store in code)

**Important**: Change the initial password to a strong, unique password before deploying to production.

## 📄 Admin Features

| Section | Features |
|---------|----------|
| Dashboard | Stats, recent projects, recent messages |
| Manage Home | Edit hero, upload profile photo, edit links |
| Manage About | Add/edit/delete skills and education |
| Manage Projects | Full CRUD, image uploads, featured flag |
| Manage Certificates | Full CRUD, image + PDF uploads |
| Manage Contact | View/delete messages, update contact info |
| Manage Resume | Upload/replace PDF, page settings |
| Site Settings | Site title, SEO, logo initials |

## 🔥 Firestore Collections

- `profile/main` — Hero section and personal info
- `education/{id}` — Education entries
- `skills/{id}` — Skills
- `projects/{id}` — Projects
- `certificates/{id}` — Certificates
- `contactMessages/{id}` — Contact form submissions
- `contactInfo/main` — Public contact details
- `resume/main` — Resume PDF and settings
- `siteSettings/main` — Site-wide settings
- `adminAllowlist/{email}` — Authorized admin emails

## 🚀 Deployment

### Deploy to Vercel

1. Push to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Deploy to Netlify

1. Run `npm run build`
2. Upload `dist/` folder to Netlify
3. Add `_redirects` file: `/* /index.html 200`

## 📋 Checklist

- [x] 6 public pages (Home, About, Projects, Certificates, Contact, Resume)
- [x] Admin login at `/admin`
- [x] Protected admin dashboard
- [x] Full CRUD for all content types
- [x] Cloudinary image uploads
- [x] Firebase Firestore integration
- [x] Firebase Authentication
- [x] Responsive design (mobile-first)
- [x] Framer Motion animations
- [x] Toast notifications
- [x] Confirmation dialogs
- [x] Loading skeletons
- [x] Empty states
- [x] 404 page
- [x] Firestore security rules
- [x] Honeypot spam protection

---

Built with ❤️ for Muttamsetti Indira's professional portfolio.
