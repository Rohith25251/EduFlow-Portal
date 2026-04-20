# EduFlow Portal

A premium, database-driven academic management system built with React, Tailwind CSS, and Supabase.

## 🚀 Features
- **Student Dashboard**: Real-time course progress, grades, and weekly schedule.
- **Instructor Dashboard**: Student performance grouping, analytics, and course management.
- **Supabase Integration**: 100% cloud-synced data for students, instructors, and enrollments.
- **Modern UI**: Dark mode, glassmorphism, and responsive design.

## 🛠️ Setup Instructions

1. **Clone the repository**
2. **Install dependencies**: `npm install`
3. **Database Setup**:
   - Create a new project on [Supabase](https://supabase.com).
   - Copy the contents of `supabase_setup.sql` and run them in the Supabase SQL Editor.
4. **Environment Variables**:
   - Create a `.env` file in the root.
   - Add your Supabase credentials:
     ```env
     VITE_SUPABASE_URL=your_project_url
     VITE_SUPABASE_ANON_KEY=your_anon_key
     ```
5. **Run locally**: `npm run dev`

## 🌐 Deployment (Vercel)

1. Connect your GitHub repository to Vercel.
2. In the Vercel dashboard, go to **Settings > Environment Variables**.
3. Add the following variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy!

## 📄 License
MIT
