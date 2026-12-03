export function CarFilters() {
  return (
    <form action="/cars" method="get">
      <label htmlFor="brand">Brand</label>
      <input id="brand" name="brand" />
      <label htmlFor="max-price">Maximum price</label>
      <input id="max-price" name="maxPrice" type="number" min="0" />
      <button type="submit">Apply filters</button>
    </form>
  );
}
