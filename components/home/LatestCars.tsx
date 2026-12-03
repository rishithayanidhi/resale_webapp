import Link from "next/link";

export function LatestCars() {
  return (
    <section aria-labelledby="latest-cars">
      <h2 id="latest-cars">Latest cars</h2>
      <p>Recently added vehicles will appear here.</p>
      <Link href="/cars">View all cars</Link>
    </section>
  );
}
