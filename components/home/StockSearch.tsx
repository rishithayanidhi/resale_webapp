import Link from "next/link";

export function StockSearch() {
  return (
    <form action="/cars" method="get">
      <label htmlFor="stock-search">Search inventory</label>
      <input id="stock-search" name="q" type="search" />
      <button type="submit">Search</button>
      <Link href="/cars">View all cars</Link>
    </form>
  );
}
