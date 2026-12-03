import Link from "next/link";
import { Navigation } from "./Navigation";

export function Header() {
  return (
    <header>
      <Link href="/">Car Resale</Link>
      <Navigation />
    </header>
  );
}
