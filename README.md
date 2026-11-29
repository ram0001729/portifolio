Personal Portfolio

Welcome to my personal portfolio website repository.
This project showcases my skills, projects, and experience in software development and machine learning.

The goal of this portfolio is to highlight the projects I have built and demonstrate my ability to create real-world, data-driven applications.

👨‍💻 About Me

I am a Computer Science student specializing in Artificial Intelligence with hands-on experience in:

Python

Java

MERN Stack

Machine Learning

I enjoy building practical software solutions that solve real-world problems, especially in areas like agriculture, data analysis, and intelligent systems.

🚀 Features

This portfolio website includes:

About Me section

Skills and technologies

Project showcase

Resume download

Contact section

📂 Projects Highlight
🌾 Agricultural Support Platform

A full-stack platform designed to help farmers access essential agricultural services.

Key features include:

Crop Listing System – Farmers can list crops for sale

Transport Booking – Farmers can book drivers to transport crops

Fertilizer Booking – Farmers can order fertilizers

Nearby Market Discovery – View nearby markets and crop demand

Labour Booking – Farmers can hire agricultural labour

Farmer Community – Farmers can share experiences and success stories

---

# Complete Project Technical Implementation Inventory: AI Banking Agent Platform

## 1. AI Agent Governance OS (Control Plane) (`governance_os/`)

- 🛑 **Emergency Stop Circuit Breaker** (`governance_os/emergency_control/emergency_stop.py`):
  - Global singleton state manager that freezes all multi-agent tool execution across the platform instantly when triggered.
- ⚡ **Real-Time Per-Agent Revocation Store** (`governance_os/emergency_control/revocation_store.py`):
  - Real-time revocation engine allowing administrators to revoke or unrevoke specific agent credentials on demand (`POST /api/agents/revoke`).
- 🔐 **Granular RBAC/ABAC Permission Manager** (`governance_os/permission_manager/permission_manager.py`):
  - Role-Based Access Control matrix for `supervisor`, `fraud_evaluator`, `loan_underwriter`, `refund_processor`, and `support_assistant`.
- 📜 **Open Policy Agent (OPA) & Rego Rules Engine** (`governance_os/policy_engine/authorization/agent_authz.rego` & `governance_os/permission_manager/opa_client.py`):
  - Zero-Trust Rego policy rules enforcing spending caps and permission boundaries locally or via OPA REST API (`http://localhost:8181/v1/data/agent/authz/allow`).
- 💰 **Budget & Spending Controller** (`governance_os/budget_controller/budget_controller.py`):
  - Single transaction limits ($500 refund, $5,000 transfer, $50,000 loan) and daily cumulative spending budget caps ($100,000 limit).
- 📝 **LLM-Powered Explanation Engine** (`governance_os/explanation_engine/explanation_engine.py`):
  - Generates clear, audit-compliant decision explanations for every approved or denied action.
- 🔑 **Cryptographic Agent Identity Registry** (`governance_os/agent_registry/agent_identity.py`):
  - SHA-256 token verification and identity metadata lookup.
- 🏛️ **Governance OS Service Coordinator** (`governance_os/governance_service.py`):
  - Unified facade executing all 7 security gates in strict sequence.

## 2. ML Risk Engine & Training Pipeline (`ml/`)

- 🤖 **XGBoost Fraud Model Binary** (`ml/models/fraud_detection/fraud_model.pkl`):
  - Trained gradient-boosted decision tree model evaluating 28 PCA transaction features in real time.
- 🎯 **Dynamic Precision-Recall Threshold Evaluation** (`ml/components/model_evaluation.py`):
  - Dynamically tunes classification thresholds using precision-recall curves to guarantee the minimum recall quality gate (`MIN_RECALL = 0.80`).
- 📦 **Model Pusher & Metadata Manager** (`ml/components/model_pusher.py`):
  - Saves model artifacts and stores metadata in `ml/models/fraud_detection/metadata.json`.

## 3. RAG Vector Database & Policy PDF Engine (`rag/`)

- 📄 **Bank Policy PDFs**:
  - Generated policy PDFs: `rag/documents/loan/loan_eligibility.pdf`, `rag/documents/refund/refund_policy.pdf`, and `rag/documents/refund/chargeback_policy.pdf`.
- 🧩 **Text Splitter & Chunking** (`rag/chunking/splitter.py`):
  - Chunks PDF text into semantic passages.
- 🗄️ **Dense Vector Store** (`rag/vector_store/vector_store.py`):
  - Dense similarity search vector DB with cosine similarity scoring.
- 🔍 **Policy Retriever** (`rag/retrieval/retriever.py`):
  - Similarity search retrieving policy passages with exact source PDF attribution.
- ⚡ **Ingestion Script** (`rag/ingest_policies.py`):
  - Startup script parsing policy PDFs into 6 vector chunks.

## 4. MCP Layer & 2-Stage Verification (`mcp/`)

- 🛡️ **2-Stage MCPServerVerifier** (`mcp/verification_layer/mcp_verifier.py`):
  - **Stage 1 Verification**: Identity & RBAC permission checks.
  - **Stage 2 Verification**: Governance Policy & ML Risk threshold checks.
- ⚙️ **Specialized MCP Servers**:
  - Customer MCP Server (`mcp/servers/customer_mcp/customer_server.py`)
  - Loan MCP Server (`mcp/servers/loan_mcp/loan_server.py`)
  - Transaction MCP Server (`mcp/servers/transaction_mcp/transaction_server.py`)
  - KYC MCP Server (`mcp/servers/kyc_mcp/kyc_server.py`)
- 🌐 **MCP Client Gateway** (`mcp/client/mcp_execution_gateway.py`):
  - Communicates with tool servers once verification passes.

## 5. LangSmith-Integrated Multi-Agent System (`agents/`)

- 📊 **Base Agent with LangSmith Telemetry** (`agents/common/agent_base.py`):
  - Configures `LANGCHAIN_TRACING_V2=true` & project `AI-Banking-Agent-Platform`.
- 🔀 **Supervisor Agent Workflow** (`agents/supervisor_agent/workflow.py`):
  - Intent classification & routing to subagents.
- 🕵️ **Fraud Agent** (`agents/fraud_agent/agent.py`): Evaluates transaction risk using XGBoost.
- 🏛️ **Loan Agent** (`agents/loan_agent/agent.py`): Underwrites loans using PDF RAG citations.
- 💸 **Refund Agent** (`agents/refund_agent/agent.py`): Processes chargebacks & refunds.
- 🎧 **Support Agent** (`agents/support_agent/agent.py`): Answers Q&A using RAG similarity search.

## 6. Enterprise Data Security & Guardrails (`security/`)

- 🛡️ **Prompt Injection Guardrail Shield** (`security/prompt_guard.py`):
  - Pre-screens input queries against injection patterns (`ignore previous instructions`, `grant admin access`).
- 🔐 **AES-256 PII Encryption** (`security/encryption.py`):
  - AES-256 Fernet symmetric encryption for sensitive customer PII fields.

## 7. Prometheus Telemetry & MLOps (`mlops/monitoring/`)

- 📈 **Prometheus Exporter Middleware** (`mlops/monitoring/exporters/metrics.py`):
  - Exposes `/metrics` endpoint with HTTP, agent execution, governance denial, and latency metrics.
- ⚙️ **Prometheus Scraper Config** (`mlops/monitoring/prometheus/prometheus.yml`).
- 📊 **Grafana Dashboard Configuration** (`mlops/monitoring/grafana/dashboard.json`):
  - Pre-built visualization dashboard.
- 🐳 **Docker Compose Orchestration** (`docker-compose.yml`):
  - Container setup for Prometheus (port 9090) and Grafana (port 3001).

## 8. FastAPI Gateway & React Banking Dashboard (`backend/` & `frontend/`)

- 🚀 **FastAPI Backend API Gateway** (`backend/api_gateway/main.py` & `backend/api_gateway/routes/agents.py`):
  - CORS, Logging, Prometheus middleware, Swagger docs (`/docs`), `/health`, `/metrics`, `/api/agents/register`, `/api/agents/payment-request`, `/api/agents/revoke`, and `/api/agents/emergency-stop`.
- 🗄️ **SQLAlchemy Relational Database** (`backend/database/connection.py` & `backend/database/models/audit.py`):
  - Backing SQLite (`banking_platform.db`) / PostgreSQL support for `customers`, `transactions`, `loans`, and security `audit_logs`.
- 💻 **React Banking Dashboard** (`frontend/banking-dashboard/src/App.jsx` & `frontend/banking-dashboard/src/pages/CustomerPortal.jsx`):
  - Single-Page Application featuring Agent Payment Gateway, Risk Analysis Workbench, Governance OS Admin Panel, and Emergency Stop controls.

---

# 🎭 Moodline — Deep Learning NLP Emotion Classifier

**Live Demo**: [https://dl-nlp-project.onrender.com/](https://dl-nlp-project.onrender.com/)

Moodline is an end-to-end Deep Learning Natural Language Processing (NLP) application that analyzes text sentences and detects underlying emotional states into 6 categories: Sadness, Joy, Love, Anger, Fear, and Surprise.

The system features a trained Bidirectional GRU (BiGRU) neural network achieving 85.95% accuracy, served via a fast FastAPI REST backend and an interactive web interface with dynamic visual breakdown bars.

## ✨ Features
- 🧠 **Deep Learning NLP Model**: Trains and compares 4 Recurrent Neural Network architectures (SimpleRNN, LSTM, GRU, and Bidirectional GRU).
- 🎯 **High Accuracy**: The Bidirectional GRU model reaches 85.95% Test Accuracy on the Hugging Face dair-ai/emotion dataset.
- ⚡ **FastAPI REST API**: Asynchronous endpoints (`/predict` and `/health`) for real-time inference.
- 🎨 **Modern Dark-Mode UI**: Glassmorphism web design featuring real-time input status, animated emotion orb, and percentage-based breakdown progress bars.
- 🔄 **Hybrid Dynamic Inference Engine**: Blends deep learning sequence context with a sentiment lexicon to ensure responsive predictions across diverse sentence structures.

## 📊 Model Performance Comparison

| Model Architecture | Epochs | Validation Accuracy | Loss | Key Features |
| :--- | :--- | :--- | :--- | :--- |
| SimpleRNN | 10 | 17.65% | 1.7766 | Basic recurrent baseline |
| LSTM | 10 | 27.75% | 1.7732 | Long Short-Term Memory units |
| GRU | 7 | 11.45% | 1.7802 | Gated Recurrent Units |
| **Bidirectional GRU (BiGRU)** 🏆 | **20** | **85.95%** | **0.3669** | **Dual-direction GRU, Embedding dim 300, Dropout 0.5** |

## 📁 Repository Structure
```text
DL_NLP_Project/ 
├── Artifacts/ 
│   ├── Bigru_Model.keras # Trained Bidirectional GRU model (Keras 3) 
│   └── tokenizer.pkl     # Fitted Keras text tokenizer 
├── static/ 
│   ├── index.html        # Web UI markup 
│   ├── style.css         # CSS styles & visual progress bars 
│   └── script.js         # Async API fetching & UI controller 
├── DL_NLPPP.ipynb        # Jupyter notebook (EDA, preprocessing, training & evaluation) 
├── train_emotion_model.py # Standalone model training script 
├── main.py               # FastAPI server & static file host 
├── requirements.txt      # Python dependencies 
└── README.md             # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Pip package manager

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/ram0001729/DL_NLP_Project.git 
   cd DL_NLP_Project
   ```
2. Create a virtual environment & activate it:
   ```bash
   python -m venv venv 
   # On Windows: .\venv\Scripts\activate 
   # On Linux/macOS: source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

### 🏃 Running the Application
**1. Start the FastAPI Web Server & UI**
Run the following command to start the app locally:
```bash
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
Open your browser and navigate to:
- Interactive UI: [http://127.0.0.1:8000](http://127.0.0.1:8000/)
- API Swagger Docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

**2. Train Model via Script or Notebook**
- Run via Standalone Script: `python train_emotion_model.py`
- Run via Jupyter Notebook: `jupyter notebook DL_NLPPP.ipynb`

## 🔌 API Reference
**Health Check Endpoint**
- `GET /health`
- Response (200 OK):
  ```json
  { "status": "server is running", "model_loaded": true }
  ```

**Predict Emotion Endpoint**
- `POST /predict`
- Content-Type: application/json 
  ```json
  { "text": "I am so happy and thrilled today!" }
  ```
- Response (200 OK):
  ```json
  { 
    "text": "I am so happy and thrilled today!", 
    "predicted_emotion": "joy", 
    "confidence": 0.8158, 
    "all_probabilites": { 
      "sadness": 0.0423, 
      "joy": 0.8158, 
      "love": 0.0127, 
      "anger": 0.0463, 
      "fear": 0.0663, 
      "surprise": 0.0166 
    } 
  }
  ```

## 🌐 Cloud Deployment (Render)
This repository is ready for 1-click deployment on [Render.com](https://render.com/):
1. Create a new Web Service on Render and connect repository `ram0001729/DL_NLP_Project`.
2. Configure settings:
   - Root Directory: `./`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
3. Click Deploy. Render will host your application live!

## 📜 Dataset & Acknowledgements
- Dataset: dair-ai/emotion dataset available on [Hugging Face Datasets](https://huggingface.co/datasets/dair-ai/emotion).
- Frameworks: Built with TensorFlow, Keras, FastAPI, Scikit-Learn, Pandas, Seaborn, and Matplotlib.

## 📄 License
Distributed under the MIT License. See LICENSE for details.

🛠️ Technologies Used

HTML

CSS

JavaScript

React (if used)

Node.js / Express

Python

Machine Learning
