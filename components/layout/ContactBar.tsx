import Link from "next/link";

export function ContactBar() {
  return (
    <aside aria-label="Contact">
      <Link href="/contact">Get in touch about a vehicle</Link>
    </aside>
  );
}
