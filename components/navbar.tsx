import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="bg-green-900 text-white p-4 flex justify-between items-center sticky top-0 z-10">
      <Link href="/" className="font-bold text-yellow-400 text-xl">GUZANG</Link>
      <div className="flex gap-3 text-sm">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/savings">Savings</Link>
        <Link href="/loans">Loans</Link>
        <Link href="/admin">Admin</Link>
      </div>
    </nav>
  );
}
