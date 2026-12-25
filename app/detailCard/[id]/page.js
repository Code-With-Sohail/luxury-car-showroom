"use client";

import { cars } from "@/app/data/car";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useRef, useEffect, useState } from "react";
import { MinusCircleIcon, PlusCircleIcon } from "@phosphor-icons/react";
import gsap from "gsap";
import "./detail.css";

export default function Page() {
    const [quantity, setQuantity] = useState(1);
    const [open, setopen] = useState(false)

    const leftRef = useRef(null);
    const rightRef = useRef(null);

    const { id } = useParams();

    const car = cars.find((item) => item.id === Number(id));

    // Quantity increase
    const increase = () => {
        setQuantity((prev) => prev + 1);
    };

    // Quantity decrease
    const decrease = () => {
        setQuantity((prev) => prev - 1)

        if (quantity === 1) {
            setQuantity(1)
        }
    };

    // Total price
    const price = (car) => {
        return quantity * car.price
    }

    // GSAP Animation
    useEffect(() => {
        if (!car) return;

        const tl = gsap.timeline();

        tl.fromTo(
            leftRef.current,
            { x: -150, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 1.5,
                ease: "power3.out",
            }
        );

        tl.fromTo(
            rightRef.current,
            { x: 150, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 1.5,
                ease: "power3.out",
            },
            "<"
        );

        return () => tl.kill();
    }, [car]);

    if (!car) {
        return <h1>Car Not Found</h1>;
    }

    const opendone = () => {
        return (
            <div className="overlay">
                <div className="done" ref={popupRef}>
                    <img src="/checkIcon.gif" width={60} alt="check" />
                    <h1>Payment Done</h1>
                    <p>Your order has been placed successfully.</p>
                    <button onClick={() => setopen(false)}>Close</button>
                </div>
            </div>
        )
    }

    // pop up animation

    const popupRef = useRef(null);

    useEffect(() => {
        if (open && popupRef.current) {
            gsap.fromTo(
                popupRef.current,
                {
                    scale: 0.5,
                    opacity: 0,
                    y: 50,
                    rotateX: 20,
                },
                {
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    duration: 0.7,
                    ease: "back.out(1.7)",
                }
            );
        }
    }, [open]);

    return (
        <>
            {open && opendone()}
            <div className="detailCard">

                <div className="left" ref={leftRef}>
                    <Image
                        src={car.image}
                        width={480}
                        height={480}
                        alt={car.title}
                        style={{ borderRadius: 20 }}
                    />
                </div>

                <div className="right" ref={rightRef}>

                    <h2>{car.title}</h2>

                    <p className="para">
                        {car.description}
                    </p>

                    <p className="price">
                        ${price(car).toLocaleString()}
                    </p>

                    <div className="quantity">

                        <MinusCircleIcon
                            onClick={decrease}
                            className="minus"
                            size={42}
                        />

                        <h3>{quantity}</h3>

                        <PlusCircleIcon
                            onClick={increase}
                            className="plus"
                            size={42}
                        />

                    </div>

                    <div className="buy-btn">
                        <button onClick={() => setopen(opendone)}>Buy Now</button>
                    </div>

                </div>
            </div>
        </>
    );
}
