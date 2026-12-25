"use client"
import React from 'react'
import "./page.css"
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useSession, signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function page() {
  const headingRef = useRef(null);

  useEffect(() => {
    // heading animation
    gsap.fromTo(
      headingRef.current.children,
      {
        opacity: 0,
        y: 40,
        filter: "blur(8px)",
      },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
      }
    );
  }, []);

  const heading = "Login Now!";

  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/home");
    }
  }, [status, router]);

  const sendHomeWithGoogle = () => {
    if (status === "authenticated") {
      router.push("/home");
    } else if (status === "unauthenticated") {
      signIn("google", { callbackUrl: "/home" });
    }
  };

  const sendHomeWithGithub = () => {
    if (status === "authenticated") {
      router.push("/home");
    } else if (status === "unauthenticated") {
      signIn("github", { callbackUrl: "/home" });
    }
  };


  return (
    <div className="login">
      <h1 ref={headingRef}>
        {heading.split("").map((letter, index) => (
          <span key={index}>
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </h1>
      <div className="social-login">
        <div className="loginCard">
          <button onClick={sendHomeWithGoogle}>
            <img width={35} height={35} src="https://www.google.com/favicon.ico" alt="google" />
            <p>Continue With Google</p>
          </button>
        </div>

        <div className="loginCard">
          <button onClick={sendHomeWithGithub}>
            <img width={35} height={35} src="https://github.com/favicon.ico" alt="github" />
            <p>Continue With Github</p>
          </button>
        </div>
      </div>
    </div>
  )
}