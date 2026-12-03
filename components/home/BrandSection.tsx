import Link from "next/link";

const featuredBrands = ["Toyota", "Honda", "Ford"];

export function BrandSection() {
  return (
    <section aria-labelledby="featured-brands">
      <h2 id="featured-brands">Browse by brand</h2>
      <ul>
        {featuredBrands.map((brand) => (
          <li key={brand}>
            <Link href={`/brands/${brand.toLowerCase()}`}>{brand}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
