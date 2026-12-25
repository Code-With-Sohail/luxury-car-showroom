
import Link from "next/link";
import "./about.css";

export default function About() {
    return (
        <main className="about">

            <section className="about-hero">
                <span className="about-tag">ABOUT OUR SHOWROOM</span>

                <h1>
                    Experience The Art Of
                    <span> Luxury Driving</span>
                </h1>

                <p>
                    Discover a world where luxury meets performance.
                    We bring together the finest collection of premium
                    automobiles for those who expect nothing less than excellence.
                </p>

                <Link href="/shopping" className="about-btn">
                    Explore Collection
                </Link>
            </section>

            <section className="about-content">
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
                        alt="Luxury sports car"
                    />
                </div>

                <div className="about-text">
                    <span>WHO WE ARE</span>
                    <h2>More Than Just A Car Showroom</h2>

                    <p>
                        We believe a car is more than just a vehicle.
                        It represents passion, style, innovation and freedom.
                        Our showroom brings together some of the world's
                        most iconic luxury automobiles.
                    </p>

                    <p>
                        From elegant luxury sedans to powerful supercars,
                        explore a collection designed for people who love
                        extraordinary driving experiences.
                    </p>
                </div>
            </section>

            <section className="about-stats">
                <div>
                    <h2>50+</h2>
                    <p>Luxury Cars</p>
                </div>

                <div>
                    <h2>20+</h2>
                    <p>Premium Brands</p>
                </div>

                <div>
                    <h2>100%</h2>
                    <p>Passion For Luxury</p>
                </div>
            </section>

            <section className="about-bottom">
                <h2>Find Your Dream Car</h2>
                <p>
                    Your next extraordinary driving experience starts here.
                </p>

                <Link href="/shopping" className="about-btn">
                    View All Cars
                </Link>
            </section>

        </main>
    );
}

export const metadata = {
  title: "About || Luxury-Car-Showroom",
}
