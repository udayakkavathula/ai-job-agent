import { useState } from "react";
import axios from "axios";

function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        skills: "",
        experience: "",
        education: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSignup = async () => {
        try {
            await axios.post("http://localhost:8000/signup", form);
            alert("Signup successful ✅");
        } catch (err) {
            alert("Signup failed ❌");
        }
    };

    return (
        <div style={styles.container}>
            <h2>Signup</h2>

            <input name="name" placeholder="Name" onChange={handleChange} />
            <input name="email" placeholder="Email" onChange={handleChange} />
            <input name="password" placeholder="Password" type="password" onChange={handleChange} />
            <input name="skills" placeholder="Skills" onChange={handleChange} />
            <input name="experience" placeholder="Experience" onChange={handleChange} />
            <input name="education" placeholder="Education" onChange={handleChange} />

            <button onClick={handleSignup}>Signup</button>
        </div>
    );
}

const styles = {
    container: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        width: "300px",
        margin: "50px auto"
    }
};

export default Signup;