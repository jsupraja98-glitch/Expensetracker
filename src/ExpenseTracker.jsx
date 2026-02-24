import { useState, useEffect } from "react";
import "./App.css";

function ExpenseTracker() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = () => {
    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: parseFloat(amount),
      type,
    };

    setTransactions([...transactions, newTransaction]);
    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // 🔹 Calculations
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((total, t) => total + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((total, t) => total + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="container">
      <div className="card">
        <h1>Income & Expense Tracker</h1>

        {/* 🔹 Summary Section */}
        <div style={{ marginBottom: "15px" }}>
          <h3>Balance: ₹ {balance}</h3>
          <p style={{ color: "green" }}>Income: ₹ {income}</p>
          <p style={{ color: "red" }}>Expense: ₹ {expense}</p>
        </div>

        {/* 🔹 Input Section */}
        <div className="input-group">
          <input
            type="text"
            placeholder="Description"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button onClick={addTransaction}>Add</button>
        </div>

       
        <ul className="list">
          {transactions.map(t => (
            <li key={t.id}>
              {t.text} - ₹ {t.amount} ({t.type})
              <button onClick={() => deleteTransaction(t.id)}>X</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ExpenseTracker;
