"use client";
import Navbar from "@/components/Navbar";
import { member, transactions } from "@/lib/mockData";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar />
      <div className="p-4 max-w-md mx-auto">
        <h1 className="text-xl font-bold">Hello, {member.name} 👋</h1>
        <p className="text-gray-500 text-sm">{member.branch} Branch • {member.phone}</p>
        <div className="mt-4 bg-green-900 text-white rounded-2xl p-5">
          <p className="text-sm text-green-200">Total Balance</p>
          <h2 className="text-3xl font-bold">{member.balance.toLocaleString()} FCFA</h2>
          <div className="flex gap-3 mt-4">
            <div className="bg-white/10 rounded-xl p-3 flex-1"><p className="text-xs">Savings</p><p className="font-bold">{member.savings.toLocaleString()} FCFA</p></div>
            <div className="bg-white/10 rounded-xl p-3 flex-1"><p className="text-xs">Loan</p><p className="font-bold">{member.loan.toLocaleString()} FCFA</p><p className="text-[10px]">{member.loanDue}</p></div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <Link href="/savings" className="bg-yellow-400 text-green-900 p-4 rounded-xl text-center font-bold">+ Save with MoMo</Link>
          <Link href="/loans" className="bg-white border p-4 rounded-xl text-center font-bold shadow-sm">Request Loan</Link>
        </div>
        <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm">
          <p className="font-bold">Christmas Savings - {member.goal}%</p>
          <div className="h-3 bg-gray-200 rounded-full mt-2"><div className="h-3 bg-yellow-400 rounded-full" style={{ width: `${member.goal}%` }} /></div>
          <p className="text-xs text-gray-500 mt-2">Goal: 130,000 FCFA • Saved: 85,000 FCFA</p>
        </div>
        <h3 className="mt-5 font-bold">Recent Transactions</h3>
        {transactions.map((t) => (
          <div key={t.id} className="bg-white p-3 rounded-xl mt-2 flex justify-between shadow-sm">
            <div><p className="font-bold text-sm">{t.type}</p><p className="text-xs text-gray-500">{t.date} • {t.status}</p></div>
            <p className={`font-bold ${t.amount < 0 ? "text-red-500" : "text-green-700"}`}>{t.amount.toLocaleString()} FCFA</p>
          </div>
        ))}
      </div>
    </div>
  );
}
