function CoverLetterView({ letter }) {
  if (!letter) return null;

  return (
    <div style={styles.container}>
      <p style={styles.text}>{letter}</p>
    </div>
  );
}

const styles = {
  container: {
    background: "white",
    padding: "25px",
    borderRadius: "10px",
    marginTop: "15px",
    lineHeight: "1.6",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  text: {
    whiteSpace: "pre-line"
  }
};

export default CoverLetterView;