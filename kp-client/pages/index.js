import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const sendKP = async () => {
    try {
      await axios.post("/api/send", { email });
      setStatus("КП отправлено!");
    } catch {
      setStatus("Ошибка при отправке");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Отправка КП клиенту</h1>
      <input
        type="email"
        placeholder="Email клиента"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: "8px", marginRight: "8px" }}
      />
      <button onClick={sendKP}>Отправить</button>
      <p>{status}</p>
    </div>
  );
}
