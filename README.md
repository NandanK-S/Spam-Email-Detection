<div align="center">

# 🛡️ AI-Based Spam Email Detection
### with Blockchain Tamper-Proof Audit Logging

[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-1.9-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)](https://scikit-learn.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br/>

> **🎓 Final Year Engineering Project** — B.E. (7th Semester)  
> *Combining Machine Learning, Heuristic Analysis, and Blockchain Integrity to build a production-grade email threat detection system.*

<br/>

```
Accuracy: 99.23%  |  F1-Score: 96.95%  |  Precision: 98.45%  |  Recall: 95.49%
```

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [ML Pipeline](#-ml-pipeline)
- [Model Performance](#-model-performance)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [API Reference](#-api-reference)
- [Testing](#-testing)
- [Security Hardening](#-security-hardening)
- [Blockchain Logging](#-blockchain-logging)
- [Team & Academic Context](#-team--academic-context)

---

## 🔍 Overview

This project implements a **full-stack AI Spam Email detection system** that classifies emails as spam or legitimate in real time. What sets it apart from conventional solutions is the integration of a **custom blockchain layer** that creates an immutable, tamper-evident audit trail of every prediction — ensuring forensic accountability alongside intelligent classification.

The system is built as a production-grade web application with a **Next.js** frontend, a **FastAPI** inference server, and a multi-stage ML pipeline trained on real SMS and email datasets.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🤖 **AI Classification** | Random Forest model with TF-IDF + 11 handcrafted heuristic features |
| 🔗 **Blockchain Audit Log** | SHA-256 chained blocks — tamper-proof, immutable prediction history |
| 🔍 **Visual Chain Verification** | Interactive block strip, stored vs recomputed block hash, and tamper diff |
| 📊 **Model Comparison** | Live dashboard comparing 5 ML models across 2 balancing strategies |
| 🧩 **Feature Breakdown** | Transparent view of every feature that influenced each prediction |
| 🛡️ **Security Hardened** | Input validation, HTTP security headers, 60s timeout guards, error masking |
| ⚡ **High Performance** | Model comparison caching, paginated blockchain log, concurrent-safe writes |
| ✅ **79 Automated Tests** | Unit, integration, E2E, security, and load tests (`69` Python + `10` JS) |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Next.js 16 Frontend (Vercel / Port 3000)    │
│  EmailInputForm → PredictionResult → FeatureBreakdownTable      │
│  BlockchainLog (paginated) → ChainVerifyPanel (visual proof)    │
│  ModelComparisonCard                                            │
└──────────────────────────┬──────────────────────────────────────┘
                           │  HTTP (Next.js API Proxy Routes)
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│               FastAPI Backend (Render / Port 8000)              │
│                                                                 │
│  POST /api/predict             ──► inference.py                 │
│                                     ├─ features.py (11 features)│
│                                     ├─ TF-IDF vectorizer        │
│                                     ├─ StandardScaler           │
│                                     └─ Random Forest model      │
│                                                                 │
│  GET  /api/blockchain/log      ──► blockchain.py                │
│  POST /api/blockchain/verify   ──► SHA-256 chain check + proof  │
│  GET  /api/models/comparison   ──► model_comparison.json (cache)│
│  GET  /api/health              ──► live health & model status   │
└─────────────────────────────────────────────────────────────────┘
                           │
                           ▼
                  ml/data/blockchain.json
                  (SHA-256 Chained Blocks)
```

---

## 🧠 ML Pipeline

The ML pipeline is split into **4 sequential stages**, each implemented as a standalone script for reproducibility:

```
Stage 1: 01_preprocessing.py
         Raw data → cleaned text, label encoding
         (Includes transactional email samples to reduce false positives)

Stage 2: 02_split_balance.py
         Train/Test split → SMOTE oversampling + class_weight strategies

Stage 3: 03_feature_matrix.py
         TF-IDF vectorization (top 5000 terms) + 11 heuristic features
         → Sparse combined feature matrix (scipy.sparse)

Stage 4: 04_train_compare.py
         Trains 5 models × 2 balancing strategies = 10 experiments
         → Selects best by F1-score → saves artifacts
```

**Run the full pipeline:**
```bash
cd ml
python run_pipeline.py
```

### Heuristic Features (11 total)

| # | Feature | Description |
|---|---|---|
| 1 | `char_count` | Total character count |
| 2 | `word_count` | Total word count |
| 3 | `link_count` | Number of hyperlinks in the email |
| 4 | `capital_ratio` | Ratio of uppercase letters |
| 5 | `punctuation_count` | Total punctuation characters |
| 6 | `digit_count` | Total numeric digits |
| 7 | `special_char_count` | Non-alphanumeric, non-space characters |
| 8 | `avg_word_length` | Average length of words |
| 9 | `exclamation_count` | Exclamation mark frequency |
| 10 | `urgency_word_count` | Urgency trigger words (whole-word boundary) |
| 11 | `sensitive_word_count` | Sensitive information request patterns |

> **Note:** Keyword matching uses whole-word boundary regex (`\b`) and negation guards (e.g., `"we will never ask for your password"` or `"no further action required"`) to prevent false positives.

---

## 📈 Model Performance

All 10 experiments from the final training run:

| Model | Balancing | Accuracy | Precision | Recall | F1-Score |
|---|---|---|---|---|---|
| **Random Forest** | **class_weight** | **99.23%** | **98.45%** | **95.49%** | **96.95% ✅** |
| Random Forest | SMOTE | 99.23% | 100.00% | 93.98% | 96.90% |
| SVM (Linear) | class_weight | 98.85% | 96.90% | 93.98% | 95.42% |
| Gradient Boosting | class_weight | 98.85% | 96.18% | 94.74% | 95.45% |
| SVM (Linear) | SMOTE | 98.65% | 96.85% | 92.48% | 94.62% |
| Logistic Regression | class_weight | 98.37% | 92.65% | 94.74% | 93.68% |
| Logistic Regression | SMOTE | 98.27% | 92.59% | 93.98% | 93.28% |
| Multinomial NB | class_weight | 97.31% | 83.87% | 97.74% | 90.28% |
| Multinomial NB | SMOTE | 96.92% | 83.44% | 94.74% | 88.73% |
| Baseline (LR + TF-IDF only) | — | 96.63% | 99.00% | 74.44% | 84.98% |

> Best model selected by **F1-Score** to balance precision and recall on imbalanced email data.

---

## 📁 Project Structure

```
major-project/
├── app/                          # Next.js 16 Frontend
│   ├── icon.svg                  # Vector SVG app favicon
│   ├── page.js                   # Main application page
│   ├── layout.js                 # Root layout & metadata
│   ├── globals.css               # Global styles (Tailwind CSS)
│   ├── components/
│   │   ├── EmailInputForm.jsx    # Email submission form
│   │   ├── PredictionResult.jsx  # Classification result display
│   │   ├── FeatureBreakdownTable.jsx  # Per-feature explanation
│   │   ├── BlockchainLog.jsx     # Paginated audit log viewer
│   │   ├── ChainVerifyPanel.jsx  # Visual blockchain integrity verifier
│   │   ├── ModelComparisonCard.jsx    # Model metrics dashboard
│   │   └── Header.jsx            # App header
│   ├── api/                      # Next.js proxy API routes
│   │   ├── predict/route.js      # → FastAPI /api/predict
│   │   ├── blockchain/
│   │   │   ├── log/route.js      # → FastAPI /api/blockchain/log
│   │   │   └── verify/route.js   # → FastAPI /api/blockchain/verify
│   │   └── models/comparison/route.js  # → FastAPI /api/models/comparison
│   └── lib/
│       ├── api.js                # Shared API client helpers
│       └── api.test.mjs          # JS API unit tests (10 tests)
│
├── ml/                           # Python ML Backend
│   ├── 01_preprocessing.py       # Data cleaning & label encoding
│   ├── 02_split_balance.py       # Train/test split & SMOTE
│   ├── 03_feature_matrix.py      # TF-IDF + heuristic feature matrix
│   ├── 04_train_compare.py       # Multi-model training & comparison
│   ├── run_pipeline.py           # Orchestrates full ML pipeline
│   ├── features.py               # Heuristic feature extraction
│   ├── inference.py              # Prediction & thresholding logic
│   ├── backend.py                # FastAPI server
│   ├── blockchain.py             # SHA-256 blockchain implementation
│   ├── requirements.txt          # Production runtime dependencies (Render)
│   ├── requirements-dev.txt      # Local training & test dependencies
│   ├── artifacts/                # Trained model artifacts
│   │   ├── best_model.pkl        # Trained Random Forest
│   │   ├── best_model_meta.pkl   # Model metadata & metrics
│   │   ├── scaler.pkl            # StandardScaler
│   │   ├── tfidf_vectorizer.pkl  # Fitted TF-IDF vectorizer
│   │   └── model_comparison.json # All 10 experiment results
│   └── tests/                    # Automated test suite (69 tests)
│       ├── conftest.py           # Isolated temp blockchain storage for tests
│       ├── test_features.py      # Feature extraction tests
│       ├── test_inference.py     # Inference & thresholding tests
│       ├── test_blockchain.py    # Blockchain integrity tests
│       ├── test_backend.py       # FastAPI endpoint tests
│       ├── test_integration.py   # End-to-end integration tests
│       ├── test_security.py      # Security & hardening tests
│       └── run_load_test.py      # Concurrent load test
│
├── next.config.mjs               # Next.js config & HTTP security headers
├── package.json                  # Node.js dependencies
└── .gitignore
```

---

## 🛠️ Tech Stack

### Backend / ML
| Technology | Version | Purpose |
|---|---|---|
| Python | 3.11+ | Core ML & backend language |
| FastAPI | 0.110+ | REST API inference server |
| scikit-learn | 1.9.0 | ML models & preprocessing |
| imbalanced-learn | 0.14.2 | SMOTE oversampling (training) |
| NumPy / SciPy | 2.5 / 1.18 | Numerical computing |
| Pandas | 3.0.5 | Data manipulation (training) |
| Joblib | 1.6.0 | Model artifact serialization |
| Uvicorn | 0.27+ | ASGI server |

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16 | React framework with App Router |
| React | 19 | UI component library |
| Tailwind CSS | 4 | Utility-first styling |

### Infrastructure & Quality
| Technology | Purpose |
|---|---|
| SHA-256 (hashlib) | Blockchain block hashing |
| threading.RLock | Concurrent-safe blockchain reads & writes |
| pytest + httpx | Python testing (69 tests) |
| Node.js test runner | JavaScript testing (10 tests) |

---

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- npm / pnpm

### 1. Clone the Repository
```bash
git clone https://github.com/NandanK-S/Spam-Email-Detection.git
cd Spam-Email-Detection
```

### 2. Set Up the Python Backend
```bash
cd ml
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

# Install runtime + training/test dependencies locally
pip install -r requirements-dev.txt
```
*(Production hosting on Render uses `pip install -r requirements.txt` for a minimal footprint.)*

### 3. Train the ML Models *(optional — artifacts already included)*
```bash
python run_pipeline.py
```

### 4. Start the FastAPI Server
```bash
uvicorn backend:app --reload --port 8000
```

### 5. Set Up & Start the Frontend
```bash
# From the project root
npm install
npm run dev
```

### 6. Open the App
Visit **http://localhost:3000** in your browser.

---

## 📡 API Reference

All endpoints are served by FastAPI on `http://localhost:8000` (and proxied by Next.js under `/api/*`).

### `POST /api/predict`
Classifies an email as spam or ham and logs it to the blockchain.

**Request Body:**
```json
{
  "text": "Congratulations! You've won a $1000 gift card. Click here to claim now!"
}
```

**Response:**
```json
{
  "prediction": "Spam",
  "confidence": 0.94,
  "features": {
    "charCount": 73,
    "wordCount": 13,
    "linkCount": 0,
    "urgencyWordCount": 1,
    "sensitiveWordCount": 1
  },
  "emailHash": "0x96d4...",
  "blockNumber": 1,
  "blockHash": "00af38..."
}
```

### `GET /api/blockchain/log`
Returns the blockchain audit log (newest first, excluding genesis).

### `POST /api/blockchain/verify`
Verifies the integrity of the entire blockchain and returns visual proof details (`checked_blocks`, `total_blocks`, stored vs recomputed hashes, and optional `simulate_tamper` diff).

### `GET /api/models/comparison`
Returns performance metrics for the top 3 trained model experiments.

### `GET /api/health`
Returns server health, blockchain length, and model load status (`200` healthy / `503` degraded).

---

## 🧪 Testing

The project has **79 automated tests** across 7 test files (isolated from live `ml/data/blockchain.json` via `conftest.py`).

### Run Python Tests
```bash
cd ml
pytest tests/ -v
```

**Test Coverage:**
- `test_features.py` — Heuristic feature extraction & edge cases
- `test_inference.py` — Model prediction, threshold logic, legitimate cues
- `test_blockchain.py` — Block creation, SHA-256 chaining, tamper detection, capped reporting
- `test_backend.py` — FastAPI endpoint contracts & error handling
- `test_integration.py` — End-to-end prediction → blockchain flow
- `test_security.py` — Input sanitization, oversized payloads, thread safety, env gating

### Run JavaScript Tests
```bash
# From project root
npm test
```

### Run Load Test
```bash
cd ml
python tests/run_load_test.py
```

---

## 🔐 Security Hardening

The system was designed with security in mind across all layers:

- **Input Sanitization & Limits:** Prediction endpoints validate non-empty text, JSON structure, and 50 KB max length
- **Error Masking:** Internal stack traces are never exposed to API consumers
- **HTTP Security Headers:** `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` configured in `next.config.mjs`
- **Request Timeouts:** All Next.js proxy routes enforce 60-second upstream timeouts
- **Atomic File Writes:** Blockchain JSON uses atomic write with retry backoff (prevents corruption under concurrent load)
- **Thread Safety:** `threading.RLock` guards blockchain reads, writes, verification, and tamper simulation
- **Tamper Simulation Gating:** Can be disabled in production via `ALLOW_TAMPER_SIMULATION=false`

---

## 🔗 Blockchain Logging

Every email classification is logged as an immutable block:

```json
{
  "index": 1,
  "timestamp": "2026-11-24 14:30:00",
  "email_hash": "96d4a1...",
  "prediction": "spam",
  "confidence": 0.94,
  "previous_hash": "000000...",
  "nonce": 142,
  "hash": "00af38..."
}
```

Each block's `hash` is computed from its index, timestamp, `email_hash`, prediction, confidence, `previous_hash`, and `nonce` using **SHA-256** — making any retrospective tampering immediately detectable via `/api/blockchain/verify`.

---

## 👥 Team & Academic Context

<div align="center">

| Field | Details |
|---|---|
| 🎓 **Degree** | Bachelor of Engineering (B.E) |
| 📅 **Academic Year** | Final Year - 7th Semester, 2026 |
| 🏫 **Domain** | Cybersecurity and Blockchain |
| 🧑‍💻 **Developers** | [Nandan K S](https://github.com/NandanK-S) , [Akash D B](https://github.com/Akash-D-B) , [Basavaraj P](https://github.com/BasavarajPatali96) |
| 📦 **Repository** | [Spam-Email-Detection](https://github.com/NandanK-S/Spam-Email-Detection) |
| 🌐 **Live Demo** | [Visit Website](https://spam-email-detection-taupe.vercel.app/) |

</div>

This project was developed as part of the **Final Year Major Project** requirement, demonstrating the integration of:
- Applied Machine Learning (classification, NLP, feature engineering)
- Distributed system concepts (blockchain audit trails)
- Full-stack web development (Next.js + FastAPI)
- Software engineering best practices (testing, security, CI-readiness)

---

<div align="center">

**Built with ❤️ as a Final Year Engineering Project**

*If you found this project useful or interesting, consider giving it a ⭐ on GitHub!*

</div>
