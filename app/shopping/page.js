
"use client";

import "./shop.css";
import { useEffect, useRef, Suspense } from "react";
import gsap from "gsap";
import { cars } from "../data/car";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

function ShoppingContent() {
    const headingRef = useRef(null);

    const router = useRouter();
    const searchParams = useSearchParams();

    const ids = searchParams.get("ids");

    const filteredCars = ids
        ? cars.filter((car) =>
            ids.split(",").includes(String(car.id))
        )
        : cars.slice(0, 51);

    useEffect(() => {
        if (!headingRef.current) return;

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
                duration: 0.7,
                stagger: 0.08,
                ease: "power3.out",
            }
        );
    }, [ids]);

    const heading = ids
        ? "AI Recommended Cars!"
        : "All Favorate Cars Here Now!";

    const detailCard = (card) => {
        router.push(`/detailCard/${card.id}`);
    };

    return (
        <>
            <div className="heading-container">
                <h1 ref={headingRef} className="heading">
                    {heading.split("").map((letter, index) => (
                        <span key={index}>
                            {letter === " " ? "\u00A0" : letter}
                        </span>
                    ))}
                </h1>

                {ids && (
                    <div className="AIshow-btn">
                        <button onClick={() => router.push("/shopping")}>
                            Show All Cars
                        </button>
                    </div>
                )}
            </div>

            <div className="carCards">
                {filteredCars.length > 0 ? (
                    filteredCars.map((card) => (
                        <div className="cards" key={card.id}>
                            <Image
                                src={card.image}
                                alt={card.title}
                                loading="eager"
                                width={250}
                                height={250}
                                style={{ borderRadius: 10 }}
                            />

                            <p>{card.title}</p>

                            <p>
                                ${card.price.toLocaleString()}
                            </p>

                            <div className="shopping-btn">
                                <button onClick={() => detailCard(card)}>
                                    More Details
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <h2>No matching cars found!</h2>
                )}
            </div>
        </>
    );
}

export default function Page() {
    return (
        <Suspense fallback={<p>Loading cars...</p>}>
            <ShoppingContent />
        </Suspense>
    );
}