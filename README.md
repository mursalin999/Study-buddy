# 📚 Student Study Helper – SSC/HSC Study Buddy

### Created by **Ibrahim Mursalin** 🇧🇩

A comprehensive study helper web app for **SSC & HSC students in Bangladesh**. Upload your notes, get AI-powered summaries, practice MCQs, and stay on track with study reminders.

![Student Study Helper](https://img.shields.io/badge/Student%20Study%20Helper-v1.0.0-teal)
![License](https://img.shields.io/badge/license-MIT-blue)
![Made in Bangladesh](https://img.shields.io/badge/Made%20in-Bangladesh%20🇧🇩-green)

---

## ✨ Features

- 📖 **AI Chapter Summaries** – Upload notes and get instant Bangla summaries
- 📝 **MCQ Practice & Exam Mode** – Auto-generated MCQs with explanations
- 🎧 **Bangla Voice (TTS)** – Listen to summaries in Bangla
- 🤖 **Study Buddy Bot** – Chat-style daily study planner
- ⏰ **Study Reminders** – Set daily goals and reminders
- 📊 **Progress Tracking** – Study streaks, accuracy stats, weekly goals
- 💝 **bKash Donation** – Support the project via bKash (+8801911009742)
- 🌍 **Payoneer Support** – International donations accepted
- 📱 **Mobile-First** – Responsive design, works on any device
- 🇧🇩 **Bangla UI** – Full Bangla language support with Noto Sans Bengali

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/student-study-helper.git
cd student-study-helper
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

---

## 📦 Deploy to Vercel

### Method 1: Deploy via Vercel Dashboard (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Student Study Helper"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/student-study-helper.git
   git push -u origin main
   ```

2. **Go to [vercel.com](https://vercel.com)** and sign in with GitHub

3. Click **"New Project"**

4. **Import** your `student-study-helper` repository

5. Vercel auto-detects Vite — just click **"Deploy"**

6. ✅ Your app is live!

### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

---

## 🛠️ Creating GitHub Repository

### Step-by-step:

```bash
# 1. Initialize git (if not already)
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "🚀 Student Study Helper - SSC/HSC Study App by Ibrahim Mursalin"

# 4. Create repo on GitHub (go to github.com/new)
#    Name: student-study-helper
#    Description: SSC/HSC Study Helper App for Bangladesh Students

# 5. Connect and push
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-study-helper.git
git push -u origin main
```

### Using GitHub CLI:

```bash
# Install GitHub CLI: https://cli.github.com/
gh repo create student-study-helper --public --description "SSC/HSC Study Helper App for Bangladesh Students by Ibrahim Mursalin"
git push -u origin main
```

---

## 📁 Project Structure

```
student-study-helper/
├── index.html              # Entry HTML
├── vercel.json             # Vercel SPA routing config
├── package.json            # Dependencies
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript config
├── README.md               # This file
├── src/
│   ├── main.tsx            # React entry point
│   ├── App.tsx             # Root app with navigation
│   ├── index.css           # Tailwind CSS + custom styles
│   ├── utils/
│   │   ├── cn.ts           # Tailwind class merger
│   │   ├── store.ts        # LocalStorage data layer
│   │   └── mockAI.ts       # AI simulation + TTS
│   └── pages/
│       ├── Onboarding.tsx  # 5-step onboarding flow
│       ├── Dashboard.tsx   # Home dashboard
│       ├── ChapterUpload.tsx  # Upload notes
│       ├── ChapterDetail.tsx  # View summary + MCQs
│       ├── ChaptersList.tsx   # All saved chapters
│       ├── MCQSelect.tsx      # Choose chapter for MCQ
│       ├── MCQPractice.tsx    # Practice & Exam mode
│       ├── StudyBot.tsx       # Chat-style study bot
│       ├── Reminders.tsx      # Study reminder settings
│       ├── Donate.tsx         # bKash + Payoneer donations
│       └── Settings.tsx       # App settings
```

---

## 🔧 Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI Framework |
| TypeScript | Type Safety |
| Vite 7 | Build Tool |
| Tailwind CSS 4 | Styling |
| Lucide React | Icons |
| LocalStorage | Client-side Database |
| Web Speech API | Bangla Text-to-Speech |

---

## 💝 Support the Project

This app is **free for all students**. You can support development:

### bKash (Bangladesh):
- **Number:** `+8801911009742`
- Send Money via bKash app

### Payoneer (International):
- Available on the Support page in-app

---

## 👨‍💻 Created By

### **Ibrahim Mursalin**
🇧🇩 Bangladesh

Made with ❤️ for SSC/HSC students across Bangladesh.

---

## 📄 License

MIT License - feel free to use, modify, and distribute.

---

## ⚠️ Disclaimer

Student Study Helper uses AI to generate summaries and practice questions from your own notes. Please check with your teachers and books for accuracy. Do not upload full copyrighted textbooks without permission.
