import { useState } from "react";
import Login from "./Login";
import LegoList from "./LegoList";

export default function App() {
  const [token, setToken] = useState("");

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>Lego Collector</h2>

      {!token ? (
        <Login onLogin={setToken} />
      ) : (
        <>
          <button onClick={() => setToken("")} style={{ marginBottom: 10 }}>
            Logout
          </button>

          <LegoList token={token} />
        </>
      )}
    </div>
  );
}
