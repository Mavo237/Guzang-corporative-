"use client";
import Navbar from "@/components/Navbar";
import { useState } from "react";
export default function Loans() {
  const [amount, setAmount] = useState("100000");
  const [reason, setReason] = useState("Business");
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-4 max-w-md mx-auto">
        <h1 className="text-2xl font-bold">Request Loan</h1>
        <div className="bg-white p-5 rounded-2xl mt-4 shadow-sm space-y-3">
          <div><label className="text-sm font-bold">Loan Amount</label><input value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full border rounded-xl p-3 mt-1" /></div>
          <div><label className="text-sm font-bold">Reason</label><select value={reason} onChange={(e) => setReason(e.target.value)} className="w-full border rounded-xl p-3 mt-1"><option>Business</option><option>School Fees</option><option>Farming</option><option>Emergency</option></select></div>
          <div><label className="text-sm font-bold">Duration</label><select className="w-full border rounded-xl p-3 mt-1"><option>1 Month</option><option>2 Months</option><option>3 Months</option></select></div>
          <button onClick={() => setSent(true)} className="w-full bg-yellow-400 text-green-900 py-3 rounded-xl font-bold">Submit Request</button>
          {sent && <p className="bg-green-50 text-green-700 p-3 rounded-xl text-sm text-center">✅ Demo: Loan request of {amount} FCFA ({reason}) sent to Manager for approval.</p>}
        </div>
        <div className="bg-green-900 text-white p-4 rounded-2xl mt-4"><p className="font-bold">Current Loan</p><p>40,000 FCFA • Pay in 2 months • Interest: 5%</p></div>
      </div>
    </div>
  );
}
