function Sidebar() {
    return (
        <div style={styles.sidebar}>
            <h3>Filters</h3>
            <p>Location</p>
            <p>Experience</p>
            <p>Salary</p>
        </div>
    );
}

const styles = {
    sidebar: {
        width: "250px",
        padding: "20px",
        background: "#fff",
        borderRight: "1px solid #ddd"
    }
};

export default Sidebar;