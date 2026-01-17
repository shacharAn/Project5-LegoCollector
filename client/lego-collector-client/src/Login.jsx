    import { useState } from "react";

    const API_BASE = "http://localhost:5058";

    export default function Login({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        if (!res.ok) {
            setError("Login failed");
            return;
        }

        const data = await res.json();
        onLogin(data.token);
        } catch {
        setError("Server error");
        }
    }

    return (
        <div style={{ border: "1px solid #ccc", padding: 16, maxWidth: 320 }}>
        <h3>Login</h3>

        <form onSubmit={handleSubmit}>
            <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            />
            <br />
            <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />
            <br />
            <button type="submit">Login</button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <p style={{ fontSize: 12 }}>
            demo: admin / 1234
        </p>
        </div>
    );
    }
