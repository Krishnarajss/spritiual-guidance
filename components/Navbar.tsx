
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between p-5 border-b">
      <h1 className="font-bold text-xl">
        Spiritual Guide
      </h1>

      <div className="space-x-5">
        <Link href="/">Home</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </div>
    </nav>
  );
}