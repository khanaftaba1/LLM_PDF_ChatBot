# AI PDF Reader - Frontend

A modern Next.js frontend for the AI PDF Reader application.

## Features

- 🎨 Modern, beautiful UI with Tailwind CSS
- 📄 PDF upload with drag & drop
- 💬 Chat interface for asking questions
- 📱 Responsive design
- 🌙 Dark mode support

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── PDFUploader.tsx   # PDF upload component
│   ├── ChatInterface.tsx # Chat UI
│   └── DocumentList.tsx  # Document list sidebar
├── package.json
└── tsconfig.json
```

## Next Steps

- [ ] Connect to backend API
- [ ] Implement actual PDF upload
- [ ] Integrate AI chat functionality
- [ ] Add document management features

