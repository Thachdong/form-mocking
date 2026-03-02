import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./popup.css";

function Popup() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const handleClick = () => {
    setCount(count + 1);
  };

  const sendMessage = () => {
    // Gửi message đến background script
    chrome.runtime.sendMessage(
      { type: "PING", data: "Hello from popup" },
      (response) => {
        if (response) {
          setMessage(`Background replied: ${JSON.stringify(response)}`);
        }
      },
    );
  };

  return (
    <div className="popup-container">
      <h1>Extension Popup</h1>
      <div className="content">
        <button onClick={handleClick} className="btn-primary">
          Click me: {count}
        </button>
        <button onClick={sendMessage} className="btn-secondary">
          Send Message to Background
        </button>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Popup />);
