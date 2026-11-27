"use client";
import Navbar from "@/components/Navbar";
import { useState } from "react";
export default function Savings() {
  const [amount, setAmount] = useState("5000");
  const [done, setDone] = useState(false);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-4 max-w-md mx-auto">
        <h1 className="text-2xl font-bold">Savings</h1>
        <p className="text-gray-500 text-sm">Save with MTN MoMo / Orange Money via Fapshi</p>
        <div className="bg-white p-5 rounded-2xl mt-4 shadow-sm">
          <label className="text-sm font-bold">Amount (FCFA)</label>
          <input value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full border rounded-xl p-3 mt-2 text-lg font-bold" placeholder="5000" />
          <div className="flex gap-2 mt-3">
            {["5000", "10000", "20000", "50000"].map((v) => (
              <button key={v} onClick={() => setAmount(v)} className="flex-1 border rounded-lg py-2 text-sm font-bold">{v}</button>
            ))}
          </div>
          <button onClick={() => setDone(true)} className="w-full bg-green-900 text-white py-3 rounded-xl mt-4 font-bold">Pay with MoMo - Demo</button>
          {done && <p className="mt-3 bg-green-50 text-green-700 p-3 rounded-xl text-sm text-center">✅ Demo: Your savings request of {amount} FCFA don go! In real app, Fapshi go pop MoMo prompt.</p>}
        </div>
      </div>
    </div>
  );
}
