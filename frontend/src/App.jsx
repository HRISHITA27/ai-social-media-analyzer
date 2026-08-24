import { useState } from "react";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setCopied(false);
    }
  };

  const analyzeFile = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert(
        "Could not analyze the file. Make sure your FastAPI backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyContent = async () => {
    if (!result?.analysis?.suggested_content) return;

    await navigator.clipboard.writeText(
      result.analysis.suggested_content
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const score = result?.analysis?.score ?? 0;

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon">✦</div>
          <span>ContentIQ</span>
        </div>

        <div className="nav-links">
          <a href="#analyzer">Analyzer</a>
          <a href="#results">Results</a>
          <a href="#features">Features</a>

          <button className="nav-button">
            AI Analyzer
          </button>
        </div>
      </nav>

      <main>

        {/* HERO */}
        <section className="hero">

          <div className="hero-content">

            <div className="badge">
              ✨ AI-Powered Content Analysis
            </div>

            <h1>
              Turn your content into
              <span> smarter insights.</span>
            </h1>

            <p>
              Upload a PDF or image and let AI analyze your content,
              identify strengths, suggest improvements, and generate
              social-media-ready ideas.
            </p>

            <div className="hero-stats">

              <div>
                <strong>AI</strong>
                <small>Powered Analysis</small>
              </div>

              <div>
                <strong>PDF</strong>
                <small>Document Support</small>
              </div>

              <div>
                <strong>24/7</strong>
                <small>Instant Insights</small>
              </div>

            </div>

          </div>

          <div className="hero-visual">

            <div className="visual-glow"></div>

            <div className="image-card">

              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80"
                alt="People analyzing content"
              />

              <div className="floating-card card-one">
                <span>📊</span>

                <div>
                  <strong>Content Score</strong>
                  <small>AI evaluation</small>
                </div>
              </div>

              <div className="floating-card card-two">
                <span>✨</span>

                <div>
                  <strong>AI Insights</strong>
                  <small>Ready to improve</small>
                </div>
              </div>

            </div>

          </div>

        </section>


        {/* ANALYZER */}
        <section className="analyzer-section" id="analyzer">

          <div className="section-heading">

            <span>CONTENT ANALYZER</span>

            <h2>
              Analyze your content
            </h2>

            <p>
              Upload your document and get actionable AI-powered insights.
            </p>

          </div>


          <div className="upload-card">

            <div className="upload-icon">
              ☁
            </div>

            <h3>
              {file ? file.name : "Drop your file here"}
            </h3>

            <p>
              {file
                ? `${(file.size / 1024 / 1024).toFixed(2)} MB selected`
                : "PDF, PNG or JPG files are supported"}
            </p>

            <label className="file-button">

              {file ? "Choose another file" : "Choose File"}

              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileChange}
              />

            </label>


            {file && (

              <button
                className="analyze-button"
                onClick={analyzeFile}
                disabled={loading}
              >

                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Analyzing your content...
                  </>
                ) : (
                  <>
                    Analyze Content →
                  </>
                )}

              </button>

            )}

          </div>

        </section>


        {/* RESULTS */}
        {result && (

          <section className="results-section" id="results">

            <div className="section-heading">

              <span>ANALYSIS COMPLETE</span>

              <h2>
                Your content insights
              </h2>

              <p>
                Here's what our AI found in your document.
              </p>

            </div>


            {/* TOP RESULT DASHBOARD */}

            <div className="results-dashboard">

              {/* SCORE */}

              <div className="score-panel">

                <div className="score-circle">

                  <div>

                    <strong>
                      {score}
                    </strong>

                    <span>
                      /100
                    </span>

                  </div>

                </div>

                <h3>
                  Content Score
                </h3>

                <p>
                  {score >= 80
                    ? "Excellent content!"
                    : score >= 60
                    ? "Good content with room for improvement."
                    : "Your content has several opportunities for improvement."}
                </p>

              </div>


              {/* FILE INFO */}

              <div className="file-info-panel">

                <div className="panel-header">

                  <div>
                    <span>DOCUMENT</span>

                    <h3>
                      File Information
                    </h3>
                  </div>

                  <div className="document-icon">
                    📄
                  </div>

                </div>


                <div className="info-row">

                  <span>Filename</span>

                  <strong>
                    {result.filename}
                  </strong>

                </div>


                <div className="info-row">

                  <span>File Type</span>

                  <strong>
                    {result.file_type}
                  </strong>

                </div>


                <div className="info-row">

                  <span>Extraction</span>

                  <strong>
                    {result.extraction_method}
                  </strong>

                </div>


                <div className="info-row">

                  <span>Word Count</span>

                  <strong>
                    {result.analysis?.word_count?.toLocaleString()}
                  </strong>

                </div>

              </div>


              {/* SCORE BREAKDOWN */}

              <div className="score-breakdown">

                <div className="panel-header">

                  <div>

                    <span>PERFORMANCE</span>

                    <h3>
                      Score Overview
                    </h3>

                  </div>

                  <span className="score-number">
                    {score}%
                  </span>

                </div>


                <div className="progress-item">

                  <div>

                    <span>Content Quality</span>
                    <strong>{score}%</strong>

                  </div>

                  <div className="progress-bar">

                    <div
                      style={{
                        width: `${score}%`,
                      }}
                    ></div>

                  </div>

                </div>


                <div className="progress-item">

                  <div>

                    <span>Engagement Potential</span>
                    <strong>
                      {Math.min(score + 8, 100)}%
                    </strong>

                  </div>

                  <div className="progress-bar">

                    <div
                      style={{
                        width: `${Math.min(score + 8, 100)}%`,
                      }}
                    ></div>

                  </div>

                </div>


                <div className="progress-item">

                  <div>

                    <span>Optimization</span>
                    <strong>
                      {Math.max(score - 3, 0)}%
                    </strong>

                  </div>

                  <div className="progress-bar">

                    <div
                      style={{
                        width: `${Math.max(score - 3, 0)}%`,
                      }}
                    ></div>

                  </div>

                </div>

              </div>

            </div>


            {/* STRENGTHS */}

            <div className="insights-grid">

              <div className="insight-box strengths-box">

                <div className="insight-title">

                  <div className="insight-symbol">
                    💪
                  </div>

                  <div>
                    <span>WHAT'S WORKING</span>

                    <h3>
                      Strengths
                    </h3>
                  </div>

                </div>


                {result.analysis?.strengths?.map(
                  (item, index) => (

                    <div
                      className="insight-item"
                      key={index}
                    >

                      <div className="check">
                        ✓
                      </div>

                      <span>
                        {item}
                      </span>

                    </div>

                  )
                )}

              </div>


              {/* IMPROVEMENTS */}

              <div className="insight-box improvement-box">

                <div className="insight-title">

                  <div className="insight-symbol">
                    🚀
                  </div>

                  <div>
                    <span>OPPORTUNITIES</span>

                    <h3>
                      Improvements
                    </h3>
                  </div>

                </div>


                {result.analysis?.improvements?.map(
                  (item, index) => (

                    <div
                      className="insight-item"
                      key={index}
                    >

                      <div className="arrow">
                        →
                      </div>

                      <span>
                        {item}
                      </span>

                    </div>

                  )
                )}

              </div>

            </div>


            {/* AI GENERATED CONTENT */}

            <div className="suggested-content">

              <div className="generated-header">

                <div>

                  <span>✨ AI GENERATED</span>

                  <h3>
                    Suggested Social Media Content
                  </h3>

                  <p>
                    A refined version of your content,
                    optimized for social engagement.
                  </p>

                </div>


                <button
                  className="copy-button"
                  onClick={copyContent}
                >
                  {copied ? "✓ Copied!" : "Copy Content"}
                </button>

              </div>


              <div className="generated-content">

                {result.analysis?.suggested_content}

              </div>

            </div>


            {/* EXTRACTED TEXT */}

            <details className="raw-content">

              <summary>
                View extracted document text
              </summary>

              <div>
                {result.text}
              </div>

            </details>

          </section>

        )}


        {/* FEATURES */}

        <section className="features" id="features">

          <div className="section-heading">

            <span>WHY CONTENTIQ</span>

            <h2>
              Everything you need to improve content
            </h2>

          </div>


          <div className="feature-grid">

            <div className="feature-card">

              <div>🤖</div>

              <h3>
                AI Analysis
              </h3>

              <p>
                Automatically understand and evaluate
                your uploaded content.
              </p>

            </div>


            <div className="feature-card">

              <div>📈</div>

              <h3>
                Content Score
              </h3>

              <p>
                Quickly see how strong your content is
                and where it can improve.
              </p>

            </div>


            <div className="feature-card">

              <div>💡</div>

              <h3>
                Smart Suggestions
              </h3>

              <p>
                Get practical recommendations for
                stronger social content.
              </p>

            </div>

          </div>

        </section>

      </main>


      {/* FOOTER */}

      <footer>

        <div className="logo">

          <div className="logo-icon">
            ✦
          </div>

          <span>
            ContentIQ
          </span>

        </div>

        <p>
          AI-powered social media content analysis.
        </p>

      </footer>

    </div>
  );
}

export default App;