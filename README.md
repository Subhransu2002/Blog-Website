# 🚀 MegaBlog - React 19 & Appwrite Blog Platform

MegaBlog is a production-ready, feature-rich blogging application built using **React 19**, **Vite**, **Redux Toolkit**, and **Appwrite** as the backend-as-a-service. It features user authentication, full CRUD operations for blog posts, file upload/deletion for post cover images, a self-hosted TinyMCE rich text editor, and high-performance form handling.

---

## 🛠️ Technology Stack

*   **Frontend Library:** React 19 (Hooks, Context, forwardRef)
*   **Build Tool:** Vite (ESModules, ultra-fast HMR)
*   **State Management:** Redux Toolkit & React Redux (auth state tracking)
*   **Backend Services:** Appwrite Cloud (Auth, Databases, Object Storage)
*   **Rich Text Editor:** TinyMCE (Self-hosted to bypass cloud API keys)
*   **Form Management:** React Hook Form (validation, subscription-based dynamic slug generation)
*   **Styling:** Tailwind CSS (responsive and clean dark-accent layout)
*   **Utility:** html-react-parser (safely rendering editor HTML output)

---

## ✨ Features

*   🔐 **Secure Authentication:** User sign-up, sign-in, and sign-out powered by Appwrite Auth.
*   📝 **RTE (Rich Text Editor):** Write stylized articles using lists, headers, code-blocks, links, and text formatting.
*   🖼️ **Image Storage:** Upload, preview, and delete post cover images from Appwrite bucket storage.
*   🔗 **Dynamic Slug Generation:** Real-time automatic slug formatting based on the post title using React Hook Form subscription watches.
*   🛡️ **Protected Navigation:** Middleware-style `<AuthLayout>` wrapper guarding authenticated and unauthenticated pages.
*   ⚡ **Full CRUD Operations**: Users can create, read, update, and delete their own blog posts.

---

## 🚀 Getting Started

Follow these steps to set up the project locally:

### 1. Prerequisites
Make sure you have Node.js installed.

### 2. Clone the Repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Setup Environment Variables
Create a `.env` file in the root directory and configure your Appwrite project credentials:
```env
VITE_APPWRITE_URL="https://sgp.cloud.appwrite.io/v1"
VITE_APPWRITE_PROJECT_ID="your_project_id"
VITE_APPWRITE_DATABASE_ID="your_database_id"
VITE_APPWRITE_COLLECTION_ID="your_collection_id"
VITE_APPWRITE_BUCKET_ID="your_bucket_id"
```

### 5. Running the App in Development Mode
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 6. Building for Production
To build the application for deployment:
```bash
npm run build
```

---

## 📁 Directory Structure

```text
src/
├── appwrite/       # Appwrite client configurations, auth methods & database services
├── components/     # Reusable UI components (Input, Select, Button, Header, RTE, etc.)
│   └── post-form/  # Unified form for creating/updating blog posts
├── conf/           # Clean meta environment configs loader
├── pages/          # Page views mapped to react-router routes
└── store/          # Redux Toolkit store and slices (authSlice.js)
```
