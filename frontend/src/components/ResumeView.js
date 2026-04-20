import React from "react";

function ResumeView({ resume }) {
  if (!resume) return null;

  // 🔥 PRINT FUNCTION
  const handlePrint = () => {
    const content = document.getElementById("resume-section").innerHTML;

    const win = window.open("", "", "width=900,height=700");
    win.document.write(`
      <html>
        <head>
          <title>Resume</title>
          <style>
            body { font-family: Arial; padding: 20px; }
          </style>
        </head>
        <body>${content}</body>
      </html>
    `);
    win.document.close();
    win.print();
  };

  const renderList = (data) => {
    if (!data) return <p>N/A</p>;

    if (Array.isArray(data)) {
      return (
        <ul>
          {data.map((item, i) => (
            <li key={i}>
              {typeof item === "object"
                ? Object.values(item).join(" ")
                : item}
            </li>
          ))}
        </ul>
      );
    }

    return <p>{data}</p>;
  };

  return (
    <div style={styles.wrapper}>
      {/* 🔥 PRINT BUTTON */}
      <button style={styles.printBtn} onClick={handlePrint}>
        Download / Print Resume
      </button>

      {/* 🔥 RESUME LAYOUT */}
      <div id="resume-section" style={styles.resume}>
        
        {/* LEFT COLUMN */}
        <div style={styles.left}>
          <h3 style={styles.sectionTitle}>Skills</h3>
          {renderList(resume.skills)}

          <h3 style={styles.sectionTitle}>Education</h3>
          {renderList(resume.education)}
        </div>

        {/* RIGHT COLUMN */}
        <div style={styles.right}>
          <h1 style={styles.name}>{resume.name}</h1>
          <p style={styles.title}>{resume.title}</p>

          <hr />

          <h3 style={styles.sectionTitle}>Summary</h3>
          <p>{resume.summary}</p>

          <h3 style={styles.sectionTitle}>Experience</h3>
          {renderList(resume.experience)}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    marginTop: "10px"
  },

  printBtn: {
    marginBottom: "10px",
    padding: "8px 15px",
    background: "#0a66c2",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px"
  },

  resume: {
    display: "flex",
    background: "white",
    borderRadius: "10px",
    overflow: "hidden"
  },

  left: {
    width: "30%",
    background: "#f4f6f8",
    padding: "20px"
  },

  right: {
    width: "70%",
    padding: "20px"
  },

  name: {
    margin: 0
  },

  title: {
    color: "#666",
    marginBottom: "10px"
  },

  sectionTitle: {
    marginTop: "20px",
    marginBottom: "10px",
    fontSize: "16px"
  }
};

export default ResumeView;