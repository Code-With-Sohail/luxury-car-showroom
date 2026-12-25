"use client"
import "./page.css"
import { useRouter } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react"
export default function Home() {
  const router = useRouter()

  const sendShoppping = () => {
    router.push("/shopping")
  }

  const { data: session } = useSession()
  return (
    <>
      {session && <h1 className="session-h1">Welcome:{session.user.email.split("@")[0]}</h1>}
      <div className="heroic">
        <div className="text">
          <p>Discover the world of luxury and performance at our premium car showroom. Explore an exclusive collection of stunning vehicles, where elegant design meets powerful performance. Whether you're looking for a stylish sports car or a luxurious everyday ride, we bring you the perfect combination of comfort, innovation, and excellence. **Your dream car is waiting for you.**</p>
          <button onClick={() => sendShoppping()}>Buy Now</button>
        </div>
        <div className="img">
          <img width={700} src="/heroic-img.jpeg" alt="heroic" />
        </div>
      </div>
    </>
  );
}
