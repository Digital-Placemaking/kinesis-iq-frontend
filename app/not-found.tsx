import Link from "next/link";
import Image from "next/image";
import Footer from "./components/Footer";

export default function NotFound() {
  return (
    <>
      <main className="kiq kiq-missing">
        <Image
          src="/images/kinesisiq/wordkinesisiq-logo.png"
          width={128}
          height={128}
          alt="KinesisIQ Inc."
        />
        <h1>404 · Page not found</h1>
        <p>The page you’re looking for may have moved.</p>
        <Link href="/" className="kiq-button">
          Back to Home
        </Link>
      </main>
      <Footer />
    </>
  );
}
