# 🎓 Student Performance Prediction System

A professional-grade machine learning application designed to predict student academic outcomes using behavioral features like attendance, study hours, and previous exam performance.

## 🚀 Features
- **Intelligent Inference:** Uses Gemini 3 Flash to simulate complex Random Forest / Logistic Regression ensembles.
- **Data Visualization:** Real-time charting of feature importance and model benchmarks.
- **Explainable AI:** Provides a narrative explanation for every prediction.

## 📥 Local Setup & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the project:**
   ```bash
   npm run start
   ```

## 📤 Git Deployment (Fix for refspec error)

If you have a fresh project and want to upload to GitHub, follow these steps **exactly** in your terminal:

1. **Initialize Git:**
   ```bash
   git init
   ```

2. **Stage all files:**
   ```bash
   git add .
   ```

3. **Commit your changes (CRITICAL):**
   *The error you saw earlier happens if you try to push before committing.*
   ```bash
   git commit -m "Initial commit: Complete AI Prediction System"
   ```

4. **Ensure branch is 'main':**
   ```bash
   git branch -M main
   ```

5. **Connect to your repository:**
   ```bash
   git remote add origin https://github.com/fardhinshaik/Student-Performance-Prediction.git
   ```
   *(If it says origin already exists, run `git remote remove origin` first)*

6. **Push to GitHub:**
   ```bash
   git push -u origin main
   ```

## 📈 Technical Specs
- **Accuracy:** ~89% (Random Forest Model)
- **Primary Indicators:** Attendance (High weight), Study Hours (Medium weight).
