# AI Social Media Analyzer

An AI-powered web application that analyzes uploaded PDF and image content and provides useful insights for creating better social media posts.

## Features

- Upload PDF or image files
- Extract text from uploaded content
- Analyze content using AI
- Identify content strengths
- Suggest improvements
- Generate social media content ideas
- Suggest relevant hashtags
- Display an overall content score

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Python
- FastAPI
- OCR for image text extraction
- PDF text extraction
- AI-powered content analysis

## Project Structure

```text
ai-social-media-analyzer/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│   └── dashboard.png
│
├── .gitignore
└── README.md

How to Start the Backend

Open PowerShell in the project root:

cd D:\social-media-content-analyzer

Create and activate the Python virtual environment:

python -m venv .venv
.venv\Scripts\Activate.ps1

Install the backend dependencies:

pip install -r backend\requirements.txt

Start the FastAPI server:

uvicorn backend.app.main:app --reload

The backend will be available at:

http://127.0.0.1:8000
How to Start the Frontend

Open a second PowerShell terminal:

cd D:\social-media-content-analyzer\frontend

Install dependencies if needed:

npm install

Start the Vite development server:

npm run dev

The frontend will be available at:

http://localhost:5173
API Endpoint
Analyze File
POST /api/analyze

Full local endpoint:

http://127.0.0.1:8000/api/analyze

The endpoint accepts an uploaded PDF or image file and returns extracted text and content analysis results.