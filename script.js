// If expenses exist in localStorage, load them
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveToStorage() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Display all expenses (for index.html)
function loadExpenses() {
  const tbody = document.querySelector("#expenseTable tbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  expenses.forEach((exp, i) => {
    const row = `<tr>
      <td>${i + 1}</td>
      <td>${exp.title}</td>
      <td>${exp.category}</td>
      <td>₹${exp.amount}</td>
      <td>${exp.date}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

// Add new expense (for add.html)
const form = document.getElementById("expenseForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const newExpense = {
      title: document.getElementById("title").value,
      amount: parseFloat(document.getElementById("amount").value),
      category: document.getElementById("category").value,
      date: new Date().toLocaleDateString()
    };
    expenses.push(newExpense);
    saveToStorage();
    alert("✅ Expense added!");
    window.location.href = "index.html";
  });
}

// Load data on home page
window.onload = loadExpenses;
