
"use client";

import React, { useState, useEffect } from "react";
import "./Navbar.css";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [notification, setNotification] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

    const router = useRouter();
    const { data: session, status } = useSession();

    // Notification automatically hide after 3 seconds
    useEffect(() => {
        if (!notification) return;

        const timer = setTimeout(() => {
            setNotification(null);
        }, 3000);

        return () => clearTimeout(timer);
    }, [notification]);

    // AI Search Function
    const handleSearch = async () => {
        if (!searchQuery.trim() || loading) return;

        try {
            setLoading(true);
            setNotification(null);

            const res = await fetch("/api/search", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    query: searchQuery,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Search failed");
            }

            if (data.ids && data.ids.length > 0) {
                router.push(`/shopping?ids=${data.ids.join(",")}`);
                setSearchQuery("");
                setMenuOpen(false);
            } else {
                setNotification({
                    type: "warning",
                    message: "No matching cars found!",
                });
            }

        } catch (error) {
            console.error("AI Search Error:", error);

            setNotification({
                type: "error",
                message: "AI Search failed. Please try again!",
            });

        } finally {
            setLoading(false);
        }
    };

    // Hamburger Menu
    const hamburger = (
        <button
            type="button"
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
        >
            <span></span>
            <span></span>
            <span></span>
        </button>
    );
    const pathName = usePathname()



    // Session Loading
    if (status === "loading") return null;


    // Main JSX
    return (
        <>
            <div className={`nav ${session ? "logged-in" : "logged-out"}`}>
                <div className="navbar">
                    {hamburger}

                    <ul
                        className={menuOpen ? "open" : ""}
                        onClick={() => setMenuOpen(false)}
                    >
                        <img
                            width={100}
                            src="/car-logo.png"
                            alt="logo"
                        />

                        {!session ? (
                            <>
                                <Link href="/">
                                    <li>Home</li>
                                </Link>

                                <Link href="/">
                                    <li>About</li>
                                </Link>

                                <Link href="/">
                                    <li>Shopping</li>
                                </Link>

                                <Link href="/">
                                    <li>Contact</li>
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link href="/home">
                                    <li>Home</li>
                                </Link>

                                <Link href="/about">
                                    <li>About</li>
                                </Link>

                                <Link href="/shopping">
                                    <li>Shopping</li>
                                </Link>

                                <Link href="/contact">
                                    <li>Contact</li>
                                </Link>
                            </>
                        )}
                    </ul>
                </div>

                {/* AI Search + Logout */}
                {session && (
                    <div className="button-search">
                        <div className="search-input">
                            {pathName === "/shopping" &&(
                            <input
                            type="text"
                            placeholder="Search any Car with AI..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSearch();
                                }
                            }}
                            />
                        )}

                            {loading && (
                                <p className="search-loading">
                                AI is searching...
                                </p>
                            )}

                            <div className="btn">
                                <button
                                    onClick={() =>
                                        signOut({ callbackUrl: "/" })
                                    }
                                    >
                                    Logout
                                </button>
                            </div>

                        </div>
                    </div>
                )}
            </div>

            {/* Notification Popup */}
            {notification && (
                <div className={`notification-popup ${notification.type}`}>

                    <span className="notification-icon">
                        {notification.type === "warning" ? "⚠" : "✕"}
                    </span>

                    <p>{notification.message}</p>

                    <button onClick={() => setNotification(null)}>
                        ×
                    </button>

                </div>
            )}
        </>
    );
}
