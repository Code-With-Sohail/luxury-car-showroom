
"use client";

import { useState } from "react";
import "./chatbot.css";

export default function Chatbot() {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        {
            role: "ai",
            text: "Welcome to our Luxury Car Showroom! How can I help you today?"
        }
    ]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!message.trim() || loading) return;

        const userMessage = message;

        setMessages(prev => [
            ...prev,
            { role: "user", text: userMessage }
        ]);

        setMessage("");
        setLoading(true);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: userMessage
                })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Something went wrong");
            }

            setMessages(prev => [
                ...prev,
                { role: "ai", text: data.reply }
            ]);

        } catch (error) {
            setMessages(prev => [
                ...prev,
                { role: "ai", text: "Sorry, something went wrong. Please try again." }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chatbot">

            <button
                className="chat-toggle"
                onClick={() => setOpen(!open)}
            >
                {open ? "✕" : "💬"}
            </button>

            {open && (
                <div className={`chat-window ${open ? "show": ""}`}>

                    <div className="chat-header">
                        <div>
                            <h3>Showroom AI</h3>
                            <p>Online Assistant</p>
                        </div>
                        <span>●</span>
                    </div>

                    <div className="chat-messages">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`chat-message ${msg.role}`}
                            >
                                {msg.text}
                            </div>
                        ))}

                        {loading && (
                            <div className="chat-message ai">
                                Typing...
                            </div>
                        )}
                    </div>

                    <div className="chat-input">
                        <input
                            type="text"
                            placeholder="Ask about luxury cars..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") sendMessage();
                            }}
                        />

                        <button onClick={sendMessage} disabled={loading}>
                            ➤
                        </button>
                    </div>

                </div>
            )}

        </div>
    );
}
