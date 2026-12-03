import type { CarListing } from "../../features/cars/types";

export function CarSpecifications({ car }: { car: CarListing }) {
  return (
    <dl>
      <dt>Brand</dt>
      <dd>{car.brand}</dd>
      <dt>Model</dt>
      <dd>{car.model}</dd>
      <dt>Year</dt>
      <dd>{car.year}</dd>
      <dt>Mileage</dt>
      <dd>{car.mileage.toLocaleString()} miles</dd>
    </dl>
  );
}
