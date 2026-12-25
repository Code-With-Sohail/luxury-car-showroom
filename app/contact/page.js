
"use client";

import { useState } from "react";
import "./contact.css";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form, [e.target.name]: e.target.value
        })
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setForm({
            name: "",
            email: "",
            subject: "",
            message: "",
        })

        const text = `Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}
Message: ${form.message}`;

        const whatsappURL = `https://wa.me/923212301190?text=${encodeURIComponent(text)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };

    return (
        <main className="contact">

            <section className="contact-hero">
                <span>GET IN TOUCH</span>
                <h1>Contact <strong>Us</strong></h1>
                <p>
                    Have questions about your dream car?
                    We are here to help you.
                </p>
            </section>

            <section className="contact-container">

                <div className="contact-info">
                    <h2>Let's Talk</h2>
                    <p>
                        Our team is ready to help you find your
                        perfect luxury automobile.
                    </p>

                    <div className="info-card">
                        <h3>📍 Location</h3>
                        <p>Karachi, Pakistan</p>
                    </div>

                    <div className="info-card">
                        <h3>📧 Email</h3>
                        <p>info@carshowroom.com</p>
                    </div>

                    <div className="info-card">
                        <h3>📞 Phone</h3>
                        <p>+92 300 1234567</p>
                    </div>

                    <div className="info-card">
                        <h3>🕒 Working Hours</h3>
                        <p>Monday - Saturday</p>
                        <p>10:00 AM - 8:00 PM</p>
                    </div>
                </div>

                <div className="contact-form">
                    <h2>Send Us A Message</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            value={form.subject}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Write Your Message..."
                            value={form.message}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            Send Message →
                        </button>
                    </form>
                </div>

            </section>
        </main>
    );
}
