// LocalStorage Expense Tracker - Dark Theme
const STORAGE_KEY = "np_expenses_v1"; // np = Nitesh Pathak (unique key)

let expenses = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// DOM elements
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const monthlyText = document.getElementById("monthlyText");
const clearBtn = document.getElementById("clearBtn");
const exportBtn = document.getElementById("exportBtn");
const importBtn = document.getElementById("importBtn");
const fileInput = document.getElementById("fileInput");

// Helpers
function formatRupee(amount){
  return "₹" + parseFloat(amount).toFixed(2);
}

function save(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  render();
}

// Render list
function render(){
  expenseList.innerHTML = "";
  if(expenses.length === 0){
    expenseList.innerHTML = '<li class="expense-item"><div class="expense-left"><div class="expense-meta"><div class="cat">No expenses yet</div><div class="date">Add your first expense</div></div></div></li>';
  } else {
    expenses.slice().reverse().forEach((exp, idx)=>{
      const realIndex = expenses.length - 1 - idx;
      const li = document.createElement("li");
      li.className = "expense-item";
      li.innerHTML = `
        <div class="expense-left">
          <div class="badge">${exp.category.charAt(0).toUpperCase()}</div>
          <div class="expense-meta">
            <div class="cat">${escapeHtml(exp.category)} <span class="note"> - ${escapeHtml(exp.note || '')}</span></div>
            <div class="date">${exp.date}</div>
          </div>
        </div>
        <div class="expense-right">
          <div class="amount">${formatRupee(exp.amount)}</div>
          <button data-idx="${realIndex}" class="delBtn" title="Delete">✖</button>
        </div>
      `;
      expenseList.appendChild(li);
    });
  }
  updateMonthlySummary();
  attachDeleteHandlers();
}

// delete handlers
function attachDeleteHandlers(){
  document.querySelectorAll(".delBtn").forEach(btn=>{
    btn.onclick = ()=>{
      const idx = parseInt(btn.getAttribute("data-idx"));
      if(confirm("Delete this expense?")) {
        expenses.splice(idx,1);
        save();
      }
    };
  });
}

// form submit
expenseForm.addEventListener("submit", (e)=>{
  e.preventDefault();
  const category = document.getElementById("category").value.trim();
  const amount = document.getElementById("amount").value;
  const date = document.getElementById("date").value;
  const note = document.getElementById("note").value.trim();
  if(!category || !amount || !date){
    alert("Please fill category, amount and date.");
    return;
  }
  const entry = { category, amount: parseFloat(amount), date, note };
  expenses.push(entry);
  save();
  expenseForm.reset();
});

// clear all
clearBtn.addEventListener("click", ()=>{
  if(confirm("Clear ALL saved expenses in this browser? This cannot be undone.")){
    expenses = [];
    save();
  }
});

// monthly summary
function updateMonthlySummary(){
  const now = new Date();
  const year = now.getFullYear();
  const month = (now.getMonth()+1);
  let total = 0;
  expenses.forEach(e=>{
    const d = new Date(e.date);
    if(d.getFullYear() === year && (d.getMonth()+1) === month){
      total += Number(e.amount);
    }
  });
  monthlyText.textContent = `You spent ${formatRupee(total)} this month`;
}

// export/import JSON
exportBtn.addEventListener("click", ()=>{
  const blob = new Blob([JSON.stringify(expenses, null, 2)], {type: "application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "expenses-export.json";
  a.click();
  URL.revokeObjectURL(url);
});

importBtn.addEventListener("click", ()=> fileInput.click());
fileInput.addEventListener("change", (ev)=>{
  const file = ev.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ()=>{
    try{
      const imported = JSON.parse(reader.result);
      if(Array.isArray(imported)){
        if(confirm("Replace current expenses with imported data?")) {
          expenses = imported;
          save();
        }
      } else {
        alert("Invalid file format. Expected JSON array.");
      }
    }catch(err){
      alert("Failed to import: " + err.message);
    }
  };
  reader.readAsText(file);
});

// utility to prevent XSS in innerHTML
function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; });
}

// initial render on load
document.addEventListener("DOMContentLoaded", ()=>{
  // set today's date default for date input
  const dateInput = document.getElementById("date");
  if(!dateInput.value){
    const now = new Date();
    dateInput.value = now.toISOString().slice(0,10);
  }
  render();
});
