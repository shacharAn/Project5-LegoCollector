    import { useEffect, useState } from "react";

    const API_BASE = "http://localhost:5058";

    export default function LegoList({ token }) {
    const [legoSets, setLegoSets] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        async function load() {
        setError("");
        try {
            const res = await fetch(`${API_BASE}/api/lego`, {
            headers: { Authorization: "Bearer " + token },
            });

            if (!res.ok) {
            setError("Failed to load");
            return;
            }

            const data = await res.json();
            setLegoSets(data);
        } catch {
            setError("Server error");
        }
        }

        load();
    }, [token]);

    async function handleAdd() {
        setError("");

        if (!name.trim() || !price) {
        setError("Enter name and price");
        return;
        }

        try {
        const res = await fetch(`${API_BASE}/api/lego`, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
            },
            body: JSON.stringify({ name, price: Number(price) }),
        });

        if (!res.ok) {
            setError("Add failed");
            return;
        }

        const created = await res.json();
        setLegoSets((prev) => [...prev, created]); // בלי רענון
        setName("");
        setPrice("");
        } catch {
        setError("Server error");
        }
    }

    async function handleDelete(id) {
        setError("");

        try {
        const res = await fetch(`${API_BASE}/api/lego/${id}`, {
            method: "DELETE",
            headers: { Authorization: "Bearer " + token },
        });

        if (res.status !== 204) {
            setError("Delete failed");
            return;
        }

        setLegoSets((prev) => prev.filter((x) => x.id !== id)); // בלי רענון
        } catch {
        setError("Server error");
        }
    }

    return (
        <div>
        <h3>My Collection</h3>

        <div style={{ marginBottom: 10 }}>
            <input
            placeholder="Set name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            />
            <input
            placeholder="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{ marginLeft: 6 }}
            />
            <button onClick={handleAdd} style={{ marginLeft: 6 }}>
            Add
            </button>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <ul>
            {legoSets.map((s) => (
            <li key={s.id}>
                {s.name} - ₪{s.price}
                <button
                onClick={() => handleDelete(s.id)}
                style={{ marginLeft: 10, color: "red" }}
                >
                Delete
                </button>
            </li>
            ))}
        </ul>
        </div>
    );
    }
