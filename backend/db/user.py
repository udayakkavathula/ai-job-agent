import sqlite3

def create_user_table():
    conn = sqlite3.connect("jobs.db")
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT,
        skills TEXT,
        experience TEXT,
        education TEXT
    )
    """)

    conn.commit()
    conn.close()