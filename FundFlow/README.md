# FundFlow - Where Ideas Find Support

FundFlow is a crowdfunding platform built with Next.js 16 (App Router), React 19, Tailwind CSS, MongoDB, and NextAuth.js. It allows creators to showcase their projects and receive contributions from supporters.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) instance (local or MongoDB Atlas)

---

## 🛠️ Environment Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and configure your credentials:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/fundflow
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_secret_key

   GOOGLE_ID=your_google_client_id
   GOOGLE_SECRET=your_google_client_secret

   GITHUB_ID=your_github_client_id
   GITHUB_SECRET=your_github_client_secret
   ```

---

## 💻 Installation & Development

Run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```text
├── actions/            # Server actions (payment, profile updates)
├── app/                # Next.js App Router (pages & API routes)
│   ├── api/            # NextAuth & payment API handlers
│   ├── creators/       # Creators directory page
│   ├── dashboard/      # User dashboard page
│   ├── login/          # Login page
│   ├── profile/        # User profile management
│   ├── user/           # Public creator profile & donation page
│   ├── globals.css     # Global styles & Tailwind CSS configuration
│   ├── layout.js       # Root layout component
│   ├── not-found.js    # Custom 404 page
│   └── page.js         # Landing home page
├── Components/         # React UI components (Navbar, Footer, Profile, etc.)
│   └── ui/             # Reusable UI components (button, dropdown, sonner)
├── lib/                # Helper utilities (clsx, tailwind-merge)
├── models/             # Mongoose schemas (User, Payment)
├── mongo.js            # MongoDB Mongoose connector logic
├── components.json     # Shadcn UI configuration
├── next.config.mjs     # Next.js configuration
└── package.json        # Project dependencies & scripts
```

---

## 🔒 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19 + Lucide Icons + React Icons + Radix UI
- **Styling**: Tailwind CSS v4
- **Database**: MongoDB via Mongoose
- **Authentication**: NextAuth.js (Google & GitHub OAuth)
