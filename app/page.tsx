import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen bg-green-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-3xl font-black text-green-900">G</div>
        <h1 className="text-4xl font-bold text-yellow-400 mt-4">GUZANG</h1>
        <p className="mt-2 text-xl">Save. Borrow. Grow Together.</p>
        <p className="mt-4 text-green-100">Cooperative for Buea, Mamfe & Cameroon. Save with MoMo, get loan fast.</p>
        <div className="w-full max-w-sm mt-8 space-y-3">
          <Link href="/dashboard" className="block bg-yellow-400 text-green-900 py-3 rounded-xl text-center font-bold">Login - Demo Member</Link>
          <Link href="/dashboard" className="block border border-white py-3 rounded-xl text-center font-bold">Join Guzang</Link>
          <Link href="/admin" className="block bg-white/10 py-3 rounded-xl text-center font-bold">Manager Login (Admin Demo)</Link>
        </div>
        <p className="text-xs text-green-200 mt-6">Demo Version • No real money • Fapshi Test Mode</p>
      </div>
    </div>
  );
}
