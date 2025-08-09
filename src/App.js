import React, { useState } from 'react';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [input, setInput] = useState({ title: '', amount: '' });

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const addExpense = (e) => {
    e.preventDefault();
    if (!input.title || !input.amount) return;

    const newExpense = {
      id: Date.now(),
      title: input.title,
      amount: parseFloat(input.amount),
      date: new Date().toLocaleDateString('en-IN') // 📅 Current date
    };

    setExpenses([newExpense, ...expenses]);
    setInput({ title: '', amount: '' });
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const totalAmount = expenses.reduce((total, expense) => total + expense.amount, 0);

  return (
    <div className="app-container">
      <h1>Expense Tracker 💸</h1>

      <div className="total">Total: ₹{totalAmount.toFixed(2)}</div>

      <form onSubmit={addExpense} className="form">
        <input
          type="text"
          name="title"
          placeholder="Expense Title"
          value={input.title}
          onChange={handleChange}
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={input.amount}
          onChange={handleChange}
        />
        <button type="submit">Add</button>
      </form>

      <ul className="expense-list">
        {expenses.map((exp) => (
          <li key={exp.id}>
            <div>
              <strong>{exp.title}</strong> — ₹{exp.amount}
              <div className="date">📅 {exp.date}</div>
            </div>
            <button onClick={() => deleteExpense(exp.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
