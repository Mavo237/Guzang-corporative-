"use client";
import Navbar from "@/components/Navbar";
import { loanRequests } from "@/lib/mockData";
import { useState } from "react";
export default function Admin() {
  const [requests, setRequests] = useState(loanRequests);
  const update = (id: number, status: string) => setRequests(requests.map(r => r.id === id ? { ...r, status } : r));
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-4 max-w-md mx-auto">
        <h1 className="text-2xl font-bold">Manager Dashboard</h1>
        <p className="text-gray-500 text-sm">Guzang Admin - Buea</p>
        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="bg-white p-3 rounded-xl text-center shadow-sm"><p className="text-xs">Members</p><p className="font-bold text-lg">128</p></div>
          <div className="bg-white p-3 rounded-xl text-center shadow-sm"><p className="text-xs">Savings</p><p className="font-bold text-lg">4.25M</p></div>
          <div className="bg-white p-3 rounded-xl text-center shadow-sm"><p className="text-xs">Loans</p><p className="font-bold text-lg">1.8M</p></div>
        </div>
        <h2 className="font-bold mt-5">Loan Requests</h2>
        {requests.map((r) => (
          <div key={r.id} className="bg-white p-4 rounded-xl mt-2 shadow-sm">
            <div className="flex justify-between"><p className="font-bold">{r.name}</p><span className={`text-xs px-2 py-1 rounded-full ${r.status === "Approved" ? "bg-green-100 text-green-700" : r.status === "Rejected" ? "bg-red-100 text-red-600" : "bg-yellow-100 text-yellow-700"}`}>{r.status}</span></div>
            <p className="text-sm text-gray-500">{r.reason} • {r.amount.toLocaleString()} FCFA</p>
            {r.status === "Pending" && <div className="flex gap-2 mt-3"><button onClick={() => update(r.id, "Approved")} className="flex-1 bg-green-700 text-white py-2 rounded-lg font-bold">Approve</button><button onClick={() => update(r.id, "Rejected")} className="flex-1 bg-red-500 text-white py-2 rounded-lg font-bold">Reject</button></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
