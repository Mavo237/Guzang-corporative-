export const member = {
  name: "Khalifa James",
  phone: "+237 670 000 000",
  branch: "Buea",
  balance: 125000,
  savings: 85000,
  loan: 40000,
  loanDue: "Pay in 2 months",
  goal: 65,
};

export const transactions = [
  { id: 1, type: "Savings - MoMo", amount: 15000, date: "27 Nov 2026", status: "Success" },
  { id: 2, type: "Loan Repayment", amount: -10000, date: "20 Nov 2026", status: "Success" },
  { id: 3, type: "Savings - MoMo", amount: 20000, date: "15 Nov 2026", status: "Success" },
  { id: 4, type: "Loan Received", amount: 40000, date: "10 Nov 2026", status: "Approved" },
];

export const loanRequests = [
  { id: 1, name: "Amina B.", amount: 100000, reason: "Business", status: "Pending" },
  { id: 2, name: "John M.", amount: 50000, reason: "School Fees", status: "Pending" },
  { id: 3, name: "Grace N.", amount: 75000, reason: "Farming", status: "Approved" },
];
