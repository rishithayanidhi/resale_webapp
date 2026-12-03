import Link from "next/link";
import type { CarListing } from "../../features/cars/types";

export function CarCard({ car }: { car: CarListing }) {
  return (
    <article>
      <h2>
        <Link href={`/cars/${car.id}`}>{car.year} {car.brand} {car.model}</Link>
      </h2>
      <p>{new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(car.price)}</p>
    </article>
  );
}
