import Link from "next/link";

export function HeroSection() {
  return (
    <section>
      <h1>Find your next car</h1>
      <p>Browse our available vehicles and find the right fit.</p>
      <Link href="/cars">Browse cars</Link>
    </section>
  );
}
