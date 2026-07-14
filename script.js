let Income = document.getElementById("income");
let expense = document.getElementById("expense");
let input = document.getElementById("input-amount");
let btn = document.getElementById("add-btn");
let mainbalce = document.getElementById("main-balance");
let description = document.getElementById("description");
let desc = document.getElementById("add-transaction")
let showtransaction = document.querySelector(".transaction-show")
btn.addEventListener("click", () => {
  let value = input.value;
  if (value > 0) {
    // positive value na income la add pnnaum negative value la expense laadd pnanum
    Income.textContent = Number(Income.textContent) + Number(value);
    mainbalce.textContent = Number(mainbalce.textContent) + Number(value);
    
    // console.log(typeof Number(Income.textContent) + value)

    // console.log(typeof Income)
  } else {
    expense.textContent = value.substring(1);
    mainbalce.textContent = Number(mainbalce.textContent) - value.substring(1);
    
  }
  let transactiondescription = document.createElement("p")
  transactiondescription.textContent = description.value
  showtransaction.appendChild(transactiondescription)

  let transactionamount = document.createElement("p")
  transactionamount.textContent = input.value
   showtransaction.appendChild(transactionamount) 
   console.log(input.value)
});


// ₹
