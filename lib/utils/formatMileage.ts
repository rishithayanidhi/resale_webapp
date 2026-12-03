export function formatMileage(mileage: number): string {
  return `${new Intl.NumberFormat("en-US").format(mileage)} miles`;
}
