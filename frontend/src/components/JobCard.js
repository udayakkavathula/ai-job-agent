import { useState } from "react";
import ResumeView from "./ResumeView";
import CoverLetterView from "./CoverLetterView";

function JobCard({ job }) {
    const [showResume, setShowResume] = useState(false);
    const [showCover, setShowCover] = useState(false);

    const handleApply = () => {
        if (job?.apply_url) {
            window.open(job.apply_url, "_blank");
        } else {
            alert("No apply link available");
        }
    };

    return (
        <div style={styles.card}>
            {/* 🔹 Job Header */}
            <div style={styles.header}>
                <h3 style={styles.title}>{job?.title || "No Title"}</h3>
                <p style={styles.company}>
                    {job?.company || "Unknown Company"}
                </p>
            </div>

            {/* 🔹 Job Description (always visible) */}
            <p style={styles.desc}>
                {job?.description
                    ? job.description
                    : "No job description available"}
            </p>

            {/* 🔹 Match Score */}
            <p style={styles.match}>
                <b>Match:</b> {job?.match_score || "N/A"}
            </p>

            {/* 🔹 Actions */}
            <div style={styles.actions}>
                <button
                    style={styles.secondaryBtn}
                    onClick={() => setShowResume(prev => !prev)}
                >
                    {showResume ? "Hide Resume" : "View Resume"}
                </button>

                <button
                    style={styles.secondaryBtn}
                    onClick={() => setShowCover(prev => !prev)}
                >
                    {showCover ? "Hide Cover Letter" : "View Cover Letter"}
                </button>

                {job?.apply_url ? (
                    <button style={styles.btn} onClick={handleApply}>
                        Apply
                    </button>
                ) : (
                    <button style={styles.disabledBtn} disabled>
                        No Apply Link
                    </button>
                )}
            </div>

            {/* 🔹 Resume Section */}
            {showResume && (
                <div style={styles.section}>
                    {job?.resume ? (
                        <ResumeView resume={job.resume} />
                    ) : (
                        <p>No resume generated</p>
                    )}
                </div>
            )}

            {/* 🔹 Cover Letter Section */}
            {showCover && (
                <div style={styles.section}>
                    {job?.cover_letter ? (
                        <CoverLetterView letter={job.cover_letter} />
                    ) : (
                        <p>No cover letter generated</p>
                    )}
                </div>
            )}
        </div>
    );
}

const styles = {
    card: {
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        marginBottom: "20px"
    },
    header: {
        marginBottom: "10px"
    },
    title: {
        margin: 0,
        fontSize: "18px"
    },
    company: {
        margin: "5px 0",
        color: "#555",
        fontWeight: "bold"
    },
    desc: {
        fontSize: "14px",
        color: "#444",
        marginTop: "10px",
        lineHeight: "1.5"
    },
    match: {
        marginTop: "10px",
        marginBottom: "10px",
        color: "#0a66c2",
        fontWeight: "bold"
    },
    actions: {
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginTop: "10px"
    },
    btn: {
        padding: "8px 15px",
        background: "#0a66c2",
        color: "white",
        border: "none",
        cursor: "pointer",
        borderRadius: "5px"
    },
    secondaryBtn: {
        padding: "6px 12px",
        background: "#e7f0ff",
        border: "none",
        cursor: "pointer",
        borderRadius: "5px"
    },
    disabledBtn: {
        padding: "8px 15px",
        background: "#ccc",
        color: "#666",
        border: "none",
        cursor: "not-allowed",
        borderRadius: "5px"
    },
    section: {
        marginTop: "15px",
        padding: "15px",
        background: "#f9f9f9",
        borderRadius: "8px"
    }
};

export default JobCard;