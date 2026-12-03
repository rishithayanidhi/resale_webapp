import Link from "next/link";

export function Footer() {
  return (
    <footer>
      <p>&copy; {new Date().getFullYear()} Car Resale</p>
      <Link href="/contact">Contact</Link>
    </footer>
  );
}
