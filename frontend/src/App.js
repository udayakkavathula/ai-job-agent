import { useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import JobCard from "./components/JobCard";

function App() {
  const [page, setPage] = useState("login");

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    skills: "",
    experience: "",
    education: ""
  });

  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 INPUT HANDLER
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 RESET FORM
  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      password: "",
      skills: "",
      experience: "",
      education: ""
    });
  };

  // 🔥 SIGNUP
  const handleSignup = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("Fill required fields");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/signup", form);

      if (res.data.error) {
        alert(res.data.error);
        return;
      }

      alert("Signup successful ✅");
      resetForm();
      setPage("login");

    } catch (err) {
      alert(err.response?.data?.error || "Signup failed");
    }
  };

  // 🔥 LOGIN
  const handleLogin = async () => {
    if (!form.email || !form.password) {
      alert("Enter email & password");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/login", {
        email: form.email,
        password: form.password
      });

      if (res.data.error) {
        alert(res.data.error);
        return;
      }

      // ✅ STORE USER (VERY IMPORTANT)
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setUser(res.data.user);
      resetForm();
      setPage("dashboard");

    } catch (err) {
      alert("Login failed");
    }
  };

  // 🔥 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");  // ✅ clear storage
    setUser(null);
    setResults([]);
    setPage("login");
  };

  // 🔥 RUN AGENT (MOST IMPORTANT FIX)
  const runAgent = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }

    if (!role || !location) {
      alert("Enter role & location");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/run-agent",
        null,
        {
          params: {
            role,
            location,
            email: user.email   // 🔥 CRITICAL FIX
          }
        }
      );

      setResults(res.data.results);

    } catch (err) {
      console.error(err);
      alert("Backend error");
    }

    setLoading(false);
  };

  // 🔴 LOGIN PAGE
  if (page === "login") {
    return (
      <div style={styles.authBox}>
        <h2>Login</h2>

        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />

        <button onClick={handleLogin}>Login</button>

        <p onClick={() => setPage("signup")} style={styles.link}>
          New user? Signup
        </p>
      </div>
    );
  }

  // 🟡 SIGNUP PAGE
  if (page === "signup") {
    return (
      <div style={styles.authBox}>
        <h2>Create Profile</h2>

        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <input name="skills" placeholder="Skills" onChange={handleChange} />
        <input name="experience" placeholder="Experience" onChange={handleChange} />
        <input name="education" placeholder="Education" onChange={handleChange} />

        <button onClick={handleSignup}>Signup</button>

        <p onClick={() => setPage("login")} style={styles.link}>
          Already have account? Login
        </p>
      </div>
    );
  }

  // 🟢 DASHBOARD
  return (
    <div>
      <Navbar setPage={setPage} user={user} onLogout={handleLogout} />

      <div style={styles.container}>
        <Sidebar />

        <div style={styles.main}>
          <div style={styles.search}>
            <input
              placeholder="Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
            <input
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <button onClick={runAgent}>Search</button>
          </div>

          {loading && <p>⏳ Fetching jobs...</p>}

          {results.length === 0 && !loading && (
            <p>No jobs yet. Try searching.</p>
          )}

          {results.map((job, i) => (
            <JobCard key={i} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  authBox: {
    width: "320px",
    margin: "100px auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },
  link: {
    color: "#0a66c2",
    cursor: "pointer",
    fontSize: "14px"
  },
  container: {
    display: "flex",
    background: "#f3f2ef",
    minHeight: "100vh"
  },
  main: {
    flex: 1,
    padding: "20px"
  },
  search: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  }
};

export default App;