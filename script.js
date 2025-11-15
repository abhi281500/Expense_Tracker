const type = document.getElementById('type');
const amount = document.getElementById('Amount');
const description = document.getElementById('Description');
const addButton = document.getElementById('add');
const clearButton = document.getElementById('clear');
const expenseList = document.getElementById('expense_list');

const category = document.getElementById('Category');
const income = document.getElementById('total_income');
const expense = document.getElementById('total_expense');
const totalAmount = document.getElementById('balance');

let expenses = [];
const date = document.getElementById('date');


addButton.onclick = function(){
if (amount.value.trim() === "" || isNaN(amount.value)) {
        alert("Please enter a valid amount");
        return;
    }


let newexpense ={
    id : Date.now(),
    type : type.value,
    amount : parseFloat(amount.value),
    description : description.value,
    category : category.value,
   Date : new Date().toISOString().split("T")[0]
}

expenses.push(newexpense);
console.log (expenses);
addtransaction();

ShowTransactions();

}   

clearButton.onclick = function(){
    type.value = 'income'
    amount.value = '';
    description.value = '';
    category.value = '';
    date.value = '';

    
}

function addtransaction(){
    if(type.value === 'income'){
        income.value =parseFloat(income.value) + parseFloat(amount.value);
        totalAmount.value = parseFloat(income.value) - parseFloat(expense.value);
       
    }else{
            expense.value = parseFloat(expense.value) + parseFloat(amount.value);
            totalAmount.value = parseFloat(income.value) - parseFloat(expense.value);
           
    }      

}

function deletetransaction(id){
     let item = expenses.find(exp => exp.id === id);
    if (!item) return;

    if (item.type === 'income') {
        income.value = parseFloat(income.value) - item.amount;
    } else {
        expense.value = parseFloat(expense.value) - item.amount;
    }

    totalAmount.value = parseFloat(income.value) - parseFloat(expense.value);

    expenses = expenses.filter(exp => exp.id !== id);

    ShowTransactions();       

}

function updatetransaction(id){
    let expenseItem = expenses.find(exp => exp.id === id);
    if(expenseItem){
        editingId = null;  // 
        type.value = expenseItem.type;
        amount.value = expenseItem.amount;
        description.value = expenseItem.description;
        category.value = expenseItem.category;
        date.value = expenseItem.Date;
    }
        addButton.innerText = "Save Update"; 
    
}


function ShowTransactions(){
    expenseList.innerHTML = '';
    expenses.forEach(expense => {
        const li = document.createElement('li');    
        li.innerHTML = `
        <span>${expense.type}</span>
        <span>${expense.amount}</span>  
        <span>${expense.description}</span>
        <span>${expense.category}</span>
        <span>${expense.Date}</span>
        <button onclick="deletetransaction(${expense.id})">Delete</button>
        <button onclick="updatetransaction(${expense.id})">Update</button>  
    
        `;
        expenseList.appendChild(li);
    }
    );
 
}







