# 🚀 Autonomous AI Job Application Agent

An **agentic AI system** that searches jobs, analyzes relevance, generates tailored resumes & cover letters, and prepares applications.

---

## 🔥 Features

* 🔍 Job Search (Adzuna API)
* 🎯 AI Match Scoring
* 🧠 Resume Generation (Personalized)
* ✉️ Cover Letter Generation
* 👤 User Profile System (Skills, Experience, Education)
* 🖥 Dashboard UI (React)
* 🔗 Direct Apply Links

---

## 🧠 Agent Workflow

1. Search jobs
2. Filter best matches
3. Generate resume (based on user profile)
4. Generate cover letter
5. Show apply link

🚧 Upcoming:

* Auto apply (Playwright agent)
* Resume PDF download
* Profile editing UI

---

## 🛠 Tech Stack

**Frontend**

* React
* Axios

**Backend**

* FastAPI
* SQLite

**AI Layer**

* LLM integration
* Prompt engineering

---

## 📸 Screenshots
Resume created
<img width="1870" height="912" alt="image" src="https://github.com/user-attachments/assets/004817b4-dd24-4013-934d-85c551da5a0e" />


Cover letter Created
<img width="1444" height="855" alt="image" src="https://github.com/user-attachments/assets/95386f09-ffdf-43bf-bdd2-3ff44eede9b6" />


After clicking on apply link
<img width="1663" height="708" alt="image" src="https://github.com/user-attachments/assets/6f6e914e-d7b3-48e1-a0a4-62977df73ff0" />


---

## ⚙️ Setup Instructions

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm start
```

---

## 🔐 Environment Variables

Create `.env`:

```
OPENAI_API_KEY=your_key
```

---

## 💡 Why This Project?

This project demonstrates:

* Agentic AI design
* Full-stack development
* Real-world automation
* AI + Web integration

---

## 👤 Author

**Uday Akkavathula**
