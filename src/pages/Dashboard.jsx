import React, { useEffect, useState } from 'react';
import { LayoutDashboard, User, LogOut, DollarSign, CreditCard, BarChart3, PieChart } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";
import { getDashboardStats, getTransactions } from "../api";

function Dashboard() {
  const [stats, setStats] = useState({ balance: 0, expenses: 0, income: 0 });
  const [transactions, setTransactions] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("raynott_user") || "{}");

  useEffect(() => {
    const load = async () => {
      try { const s = await getDashboardStats(); setStats(s); } catch(err){ console.error(err); }
      try { const t = await getTransactions(); setTransactions(t); } catch(err){ console.error(err); }
    };
    load();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("raynott_token");
    localStorage.removeItem("raynott_user");
    navigate("/");
  }

  const cards = [
    { icon: DollarSign, title: "Balance", value: `$${stats.balance}`, trend: "+0%", trendColor: "text-green-400", color: "from-purple-500 to-pink-500" },
    { icon: CreditCard, title: "Monthly Expenses", value: `$${stats.expenses}`, trend: "-5.2%", trendColor: "text-red-400", color: "from-blue-500 to-cyan-500" },
    { icon: BarChart3, title: "Investments", value: `$0`, trend: "+0%", trendColor: "text-green-400", color: "from-yellow-500 to-orange-500" },
    { icon: PieChart, title: "Transactions", value: transactions.length, trend: "+0", trendColor: "text-green-400", color: "from-indigo-500 to-purple-500" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-900 text-white">
      {/* Sidebar */}
      <aside className={`fixed md:relative transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-300 w-64 bg-slate-800 p-6 z-40 h-full flex flex-col`}>
        <div className="flex items-center space-x-2 mb-10">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
            <LayoutDashboard className="text-white" size={24} />
          </div>
          <span className="text-2xl font-bold">Raynott</span>
        </div>

        <nav className="flex-grow space-y-2">
          <Link to="/dashboard" className="flex items-center space-x-3 p-3 rounded-lg transition bg-purple-600">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/profile" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700 transition">
            <User size={20} />
            <span>Profile</span>
          </Link>
        </nav>

        <div className="pt-4 border-t border-slate-700 mt-4">
          <button onClick={handleLogout} className="flex items-center space-x-3 p-3 rounded-lg text-red-400 hover:bg-slate-700 transition w-full">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">
        <header className="flex justify-between items-center mb-10">
          <button className="md:hidden text-white" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="text-3xl font-bold">Welcome, {user?.fullName?.split(" ")[0] || "User"}!</h1>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {cards.map((card, i) => (
            <div key={i} className="p-5 rounded-xl shadow-lg bg-slate-800 border border-slate-700 hover:border-purple-500 transition">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-400">{card.title}</h3>
                <div className={`p-2 rounded-full bg-gradient-to-r ${card.color} text-white`}>
                  <card.icon size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{card.value}</p>
              <p className={`text-sm mt-1 ${card.trendColor}`}>{card.trend} vs last month</p>
            </div>
          ))}
        </div>

        {/* Transactions */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h2 className="text-2xl font-bold mb-6">Recent Transactions</h2>
          <div className="space-y-4">
            {transactions.length === 0 && <p className="text-gray-400">No transactions yet.</p>}
            {transactions.map((tx, i) => (
              <div key={i} className="flex justify-between items-center p-3 hover:bg-slate-700 rounded-lg transition">
                <div className="flex items-center space-x-3">
                  <CreditCard size={20} className="text-pink-400" />
                  <div>
                    <p className="font-semibold">{tx.type}</p>
                    <p className="text-sm text-gray-400">{new Date(tx.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <p className={`font-bold ${tx.type === "income" ? "text-green-400" : "text-red-400"}`}>
                  {tx.amount < 0 ? `-$${Math.abs(tx.amount)}` : `+$${tx.amount}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
