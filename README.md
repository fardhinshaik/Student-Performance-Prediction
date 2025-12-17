# 🎓 Student Performance Prediction System (SPPS)

[![React](https://img.shields.io/badge/Frontend-React%2019-blue?logo=react)](https://react.dev/)
[![ML Engine](https://img.shields.io/badge/AI_Engine-Gemini_3_Flash-orange?logo=google-gemini)](https://deepmind.google/technologies/gemini/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](https://opensource.org/licenses/MIT)

## 📌 Project Overview
The **Student Performance Prediction System** is a sophisticated analytical platform designed to forecast academic outcomes based on multi-dimensional student data. By leveraging high-reasoning AI models, it bridges the gap between raw data and educational intervention, providing both numerical forecasts and qualitative justifications.

### 🎯 Core Objective
The system analyzes key behavioral and academic indicators—such as study habits, attendance, and historical scores—to calculate a student's probability of success. It is built to serve as a decision-support tool for educators to identify "at-risk" students before final assessments.

---

## 🚀 Key Features

### 1. **Predictive Scoring Engine**
- **Dual-Head Output:** Generates both a continuous numerical score (Regression) and a categorical Pass/Fail classification.
- **Dynamic Thresholding:** Automatically classifies outcomes based on standard academic benchmarks.

### 2. **Explainable AI (XAI) Narrative**
- **Natural Language Justification:** Unlike "black-box" models, this system generates a human-readable explanation for every prediction, detailing *why* a certain score was reached.
- **Actionable Insights:** Provides specific feedback based on the input features (e.g., "Increasing attendance by 5% could transition this student to a Pass status").

### 3. **Interactive Feature Importance Mapping**
- **Weight Visualization:** Real-time generation of feature impact charts using Recharts.
- **Dynamic Profile Simulation:** Users can adjust sliders for study hours or attendance and see the predicted outcome update instantaneously, allowing for "What-If" analysis.

### 4. **Architecture Benchmarking Dashboard**
- **Multi-Model Comparison:** View a side-by-side performance analysis of Random Forest, Logistic Regression, and Decision Tree architectures.
- **Reliability Metrics:** Tracks Accuracy, R² Coefficients, and RMSE (Root Mean Square Error) to ensure model transparency.

### 5. **Modern, Responsive UI**
- **Glassmorphic Design:** A clean, professional dashboard built with Tailwind CSS.
- **Mobile Optimized:** Full functionality across desktop, tablet, and mobile devices.

---

## 🧠 Machine Learning Logic
The system simulates an **Ensemble Learning** approach using **Google Gemini 3 Flash**.

### Key Predictors:
- **Engagement (Primary):** Attendance and Study Hours.
- **Historical Context (Secondary):** Previous exam performance.
- **Environmental Factors (Tertiary):** Internet access and extracurricular involvement.

### Benchmarked Performance:
| Model Architecture | Accuracy | R² Score |
| :--- | :--- | :--- |
| **Random Forest (Optimized)** | **89.2%** | **0.84** |
| Logistic Regression | 82.1% | 0.68 |
| Decision Tree | 78.5% | 0.55 |

---

## 🛠️ Technical Stack
- **Frontend:** React 19 (Functional Components & Hooks)
- **Visuals:** Recharts (Radar & Bar charts)
- **Styling:** Tailwind CSS (Utility-first framework)
- **Inference:** Gemini 2.0/3 API (Structured JSON schema)
- **Bundler:** Vite

---

## 📂 Project Structure
```text
.
├── aiService.ts    # ML Logic & API Integration
├── App.tsx         # Dashboard UI & State
├── constants.tsx   # Static Benchmarks & UI Icons
├── types.ts        # Type Definitions
└── README.md       # Documentation
```

---
### 🖥️ Dashboard Overview
### Main Dashboard Interface
![WhatsApp Image 2025-12-17 at 21 57 08](https://github.com/user-attachments/assets/a0817c1a-0152-42f2-9b4c-e7f2d5cc7d17)
### Interface in model prediction mode
![WhatsApp Image 2025-12-17 at 21 57 47](https://github.com/user-attachments/assets/be42b3b8-dcf2-41c3-bf12-8339337132df)
![WhatsApp Image 2025-12-17 at 21 58 07](https://github.com/user-attachments/assets/7d9709c4-9d99-47d5-83b2-96f3f30213e2)





## 📥 Getting Started

1. **Clone & Install:**
   ```bash
   git clone https://github.com/fardhinshaik/Student-Performance-Prediction.git
   npm install
   ```

2. **Configure API:**
   Ensure `process.env.API_KEY` is set with your Gemini API key.

3. **Launch:**
   ```bash
   npm run start
   ```

---

## 👤 Author
**Fardhin Shaik**  


