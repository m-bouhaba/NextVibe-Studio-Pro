import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex gap-6 p-6 border-b">
      <Link href="/">Home</Link>
      <Link href="/services">Services</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
    </header>
  );
}