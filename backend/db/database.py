import sqlite3

conn = sqlite3.connect("jobs.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    company TEXT,
    resume TEXT
)
""")

conn.commit()


def save_job(title, company, resume):
    cursor.execute(
        "INSERT INTO jobs (title, company, resume) VALUES (?, ?, ?)",
        (title, company, resume)
    )
    conn.commit()