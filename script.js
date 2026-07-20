if (
  localStorage.getItem("loggedIn") !==
  "true"
) {
  window.location.href =
    "login.html";
}

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const title = document.getElementById("title");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const list = document.getElementById("transactionList");

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

let currency =
localStorage.getItem("currency") || "₹";

function saveData(){
localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);
}

function updateSummary(){

let totalIncome = 0;
let totalExpense = 0;

transactions.forEach(item=>{

if(item.type==="income"){
totalIncome += item.amount;
}else{
totalExpense += item.amount;
}

});

const totalBalance =
totalIncome - totalExpense;

balance.textContent =
currency + totalBalance;

income.textContent =
currency + totalIncome;

expense.textContent =
currency + totalExpense;
}

function renderTransactions(filter="all"){

list.innerHTML="";

let filtered = transactions;

if(filter!=="all"){
filtered =
transactions.filter(
item=>item.type===filter
);
}

filtered.forEach(item=>{

const li =
document.createElement("li");

li.className =
`transaction ${
item.type==="income"
? "income-item"
: "expense-item"
}`;

li.innerHTML=`
<span>
${item.title}
(${currency}${item.amount})
</span>

<button
class="delete"
onclick="deleteTransaction(${item.id})"
>
Delete
</button>
`;

list.appendChild(li);

});

updateSummary();
}

function addTransaction() {

  if (
    title.value.trim() === "" ||
    amount.value === ""
  ) {
    alert("Please fill all fields");
    return;
  }

  const transaction = {
    id: Date.now(),
    title: title.value,
    amount: Number(amount.value),
    type: type.value
  };

  transactions.push(transaction);

  saveData();
  renderTransactions();

  title.value = "";
  amount.value = "";

  document.getElementById("username").value = "";
  document.getElementById("currency").value = "₹";
  document.getElementById("welcome").textContent = "";

  localStorage.removeItem("username");
  localStorage.removeItem("currency");

  currency = "₹";

  updateSummary();
}

function deleteTransaction(id){

transactions =
transactions.filter(
item=>item.id!==id
);

saveData();

renderTransactions();
}

document
.getElementById("addBtn")
.addEventListener(
"click",
addTransaction
);

document
.querySelectorAll("[data-filter]")
.forEach(btn=>{

btn.addEventListener(
"click",
()=>{
renderTransactions(
btn.dataset.filter
);
}
);

});

document
.getElementById("themeToggle")
.addEventListener(
"click",
()=>{

document.body.classList.toggle("light");

localStorage.setItem(
"theme",
document.body.classList.contains("light")
? "light"
: "dark"
);

}
);

if(
localStorage.getItem("theme")
==="light"
){
document.body.classList.add("light");
}

document
.getElementById("saveProfile")
.addEventListener(
"click",
()=>{

localStorage.setItem(
"username",
document.getElementById("username").value
);

currency =
document.getElementById("currency").value;

localStorage.setItem(
"currency",
currency
);

renderTransactions();

}
);

renderTransactions();