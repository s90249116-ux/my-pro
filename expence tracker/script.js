// =========================
// AI Expense Tracker Pro
// =========================

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

let editId = null;
let pieChart = null;

// =========================
// Add Transaction
// =========================

function addTransaction() {

const type =
document.getElementById("type").value;

const title =
document.getElementById("title").value.trim();

const amount =
Number(document.getElementById("amount").value);

const category =
document.getElementById("category").value;

if(title === "" || amount <= 0){
alert("Please enter valid details");
return;
}

if(editId){

transactions = transactions.map(item => {

if(item.id === editId){

return {
...item,
title,
amount,
type,
category
};

}

return item;

});

editId = null;

}else{

transactions.push({
id: Date.now(),
title,
amount,
type,
category,
date: new Date().toLocaleDateString()
});

}

document.getElementById("title").value = "";
document.getElementById("amount").value = "";

saveData();
render();
}

// =========================
// Save Local Storage
// =========================

function saveData(){
localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);
}

// =========================
// Delete Transaction
// =========================

function deleteTransaction(id){

if(!confirm("Delete this transaction?"))
return;

transactions =
transactions.filter(item => item.id !== id);

saveData();
render();
}

// =========================
// Edit Transaction
// =========================

function editTransaction(id){

const item =
transactions.find(t => t.id === id);

if(!item) return;

document.getElementById("title").value =
item.title;

document.getElementById("amount").value =
item.amount;

document.getElementById("type").value =
item.type;

document.getElementById("category").value =
item.category;

editId = id;

window.scrollTo({
top:0,
behavior:"smooth"
});
}

// =========================
// Search
// =========================

function searchTransaction(){

const keyword =
document.getElementById("search")
.value
.toLowerCase();

const cards =
document.querySelectorAll(".transaction");

cards.forEach(card => {

card.style.display =
card.innerText.toLowerCase()
.includes(keyword)
? "flex"
: "none";

});

}

// =========================
// Dark Mode
// =========================

function toggleTheme(){

document.body.classList.toggle("dark");

localStorage.setItem(
"theme",
document.body.classList.contains("dark")
? "dark"
: "light"
);

}

// Load Theme

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");
}

// =========================
// Budget Tracker
// =========================

function updateBudget(expense){

const budget =
Number(
document.getElementById("budget").value
) || 0;

if(budget <= 0) return;

const percent =
Math.min(
(expense / budget) * 100,
100
);

document.getElementById("budgetBar")
.style.width = percent + "%";

document.getElementById("budgetText")
.innerText =
percent.toFixed(0) + "% Used";

if(expense > budget){

document.getElementById("insight")
.innerHTML =
"⚠ Budget exceeded! Reduce spending.";

}

}

// =========================
// AI Insight
// =========================

function generateInsight(
income,
expense
){

let message =
"✅ Spending looks healthy.";

if(expense > income){

message =
"🚨 Expenses are higher than income.";

}
else if(
income - expense > 5000
){

message =
"🎉 Great savings this month!";

}
else if(
expense > income * 0.8
){

message =
"⚠ You are spending most of your income.";

}

document.getElementById("insight")
.innerHTML = message;
}

// =========================
// Pie Chart
// =========================

function drawChart(){

const categories = {};

transactions.forEach(item => {

if(item.type === "expense"){

categories[item.category] =
(categories[item.category] || 0)
+ item.amount;

}

});

const labels =
Object.keys(categories);

const values =
Object.values(categories);

const ctx =
document.getElementById("pieChart");

if(pieChart){
pieChart.destroy();
}

pieChart =
new Chart(ctx,{
type:"pie",
data:{
labels:labels,
datasets:[{
data:values
}]
},
options:{
responsive:true,
plugins:{
legend:{
position:"bottom"
}
}
}
});

}

// =========================
// Render Dashboard
// =========================

function render(){

let income = 0;
let expense = 0;

const list =
document.getElementById(
"transactionList"
);

list.innerHTML = "";

transactions.forEach(item => {

if(item.type==="income"){
income += item.amount;
}else{
expense += item.amount;
}

list.innerHTML += `
<div class="transaction ${item.type}">

<div class="transaction-info">

<h4>${item.title}</h4>

<p>
${item.category}
•
₹${item.amount}
</p>

<small>
${item.date}
</small>

</div>

<div class="transaction-buttons">

<button
class="edit-btn"
onclick="editTransaction(${item.id})">
Edit
</button>

<button
class="delete-btn"
onclick="deleteTransaction(${item.id})">
Delete
</button>

</div>

</div>
`;

});

// Dashboard Cards

document.getElementById("income")
.innerText = "₹" + income;

document.getElementById("expense")
.innerText = "₹" + expense;

document.getElementById("balance")
.innerText =
"₹" + (income - expense);

document.getElementById("count")
.innerText =
transactions.length;

// Features

updateBudget(expense);

generateInsight(
income,
expense
);

drawChart();

}

// =========================
// Enter Key Support
// =========================

document.addEventListener(
"keydown",
(e)=>{

if(e.key==="Enter"){
addTransaction();
}

}
);

// =========================
// Start App
// =========================

render();