AI Social Media Content Analyzer

An AI-powered web application that analyzes PDF and image content, extracts text, evaluates content quality, identifies strengths and improvements, and generates social-media-ready content.

🚀 Live Demo

Frontend:
https://ai-social-media-analyzer.vercel.app/

Backend API:
https://ai-social-media-analyzer.onrender.com/

API Documentation:
https://ai-social-media-analyzer.onrender.com/docs

✨ Features
📄 PDF text extraction
🖼️ Image OCR using Tesseract
🤖 Automated content analysis
📊 Content quality score
💪 Content strengths detection
🚀 Improvement suggestions
✨ Social-media-ready content generation
📈 Content performance overview
📋 Copy generated content
🌐 Production deployment with Vercel and Render
🛠️ Tech Stack
Frontend
React
Vite
JavaScript
CSS
Backend
Python
FastAPI
Uvicorn
PyMuPDF
Pillow
Pytesseract
Deployment
Frontend: Vercel
Backend: Render
Source Control: GitHub
🏗️ Architecture
User
  │
  ▼
Vercel
React + Vite Frontend
  │
  │ POST /api/analyze
  ▼
Render
FastAPI Backend
  │
  ├── PDF Extraction
  │
  ├── Image OCR
  │
  └── Content Analysis
  │
  ▼
Analysis Result
  │
  ▼
React Results Dashboard
📁 Project Structure
ai-social-media-analyzer/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   └── analysis.py
│   │   ├── services/
│   │   │   ├── content_analyzer.py
│   │   │   ├── ocr_service.py
│   │   │   └── pdf_extractor.py
│   │   ├── utils/
│   │   │   └── file_validation.py
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│   └── dashboard.png
│
├── .gitignore
└── README.md
⚙️ Run Locally
Clone the repository
git clone https://github.com/HRISHITA27/ai-social-media-analyzer.git
cd ai-social-media-analyzer
Backend

Go to the backend directory:

cd backend

Create a virtual environment:

python -m venv venv

Activate it on Windows:

venv\Scripts\activate

Install dependencies:

pip install -r requirements.txt

Start the FastAPI server:

uvicorn app.main:app --reload

The API will be available at:

http://127.0.0.1:8000

Swagger documentation:

http://127.0.0.1:8000/docs
Frontend

Open another terminal and go to:

cd frontend

Install dependencies:

npm install

Start the Vite development server:

npm run dev

The frontend will normally be available at:

http://localhost:5173
🔌 API Endpoints
Health Check
GET /health

Example response:

{
  "status": "ok"
}
Analyze File
POST /api/analyze

Accepts PDF, PNG, JPG, and JPEG files.

The endpoint extracts the content and returns analysis results including:

Content score
Word count
Strengths
Improvements
Suggested social-media content
Extraction method
📸 Screenshot

🌐 Deployment

The application is deployed as two services:

Frontend

Vercel
https://ai-social-media-analyzer.vercel.app/

Backend

Render
https://ai-social-media-analyzer.onrender.com/

The frontend communicates with the production FastAPI backend through the /api/analyze endpoint.

🔐 CORS

The production backend allows requests from the deployed Vercel frontend.

Local development is also supported through:

http://localhost:5173
📌 Future Improvements
Real LLM-powered content analysis
User authentication
Analysis history
Social media platform-specific optimization
LinkedIn, Instagram, and X post generation
Analytics dashboard
Database integration
Drag-and-drop file upload
Cloud file storage
👩‍💻 Author

Hrishita

GitHub:
https://github.com/HRISHITA27