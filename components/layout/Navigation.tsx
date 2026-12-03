import Link from "next/link";

export function Navigation() {
  return (
    <nav aria-label="Main navigation">
      <Link href="/">Home</Link>{" "}
      <Link href="/cars">Cars</Link>{" "}
      <Link href="/about">About</Link>{" "}
      <Link href="/contact">Contact</Link>
    </nav>
  );
}
