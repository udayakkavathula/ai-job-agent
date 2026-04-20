import { FaBriefcase } from "react-icons/fa";

function Navbar({ setPage, user }) {
    return (
        <div style={styles.nav}>
            <h2 style={styles.logo}>
                <FaBriefcase /> JobAgent
            </h2>

            <div style={styles.menu}>
                {!user ? (
                    <>
                        <span onClick={() => setPage("login")}>Login</span>
                        <span onClick={() => setPage("signup")}>Signup</span>
                    </>
                ) : (
                    <>
                        <span onClick={() => setPage("dashboard")}>Home</span>
                        <span onClick={() => setPage("dashboard")}>Jobs</span>
                        <span>{user.name}</span>
                        <span onClick={() => setPage("login")}>Logout</span>
                    </>
                )}
            </div>
        </div>
    );
}

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: "#0a66c2",
        color: "white",
        alignItems: "center"
    },
    logo: {
        margin: 0
    },
    menu: {
        display: "flex",
        gap: "20px",
        cursor: "pointer",
        alignItems: "center"
    }
};

export default Navbar;