let balance = document.getElementById("balance");
balance.textContent = Number(10000);

let expenseAmount = document.getElementById("expenseAmount");
expenseAmount.textContent = Number(0);

let incomeAmount = document.getElementById("incomeAmount");
incomeAmount.textContent = Number(0);

let transactions = [];

document.getElementById("transactionForm").addEventListener("submit", function(event){

    event.preventDefault();

    let description = document.getElementById("description");

    let amount = document.getElementById("amount");

    let transactionType = document.getElementById("type");

    let category = document.getElementById("category");

    let date = document.getElementById("date");
    

    let transaction = {
            description: description.value,
            amount: Number(amount.value),
            transactionType: transactionType.value,
            category: category.value,
            date: date.value

    };


    let transactionList = document.getElementById("transactionList");


        if(transactionType.value === "expense" && Number(amount.value) <= Number(balance.textContent))
        {

            expenseAmount.textContent = Number(expenseAmount.textContent) + Number(amount.value);

            balance.textContent = Number(balance.textContent) - Number(amount.value);

        }

        else if(transactionType.value === "income")
        {

            incomeAmount.textContent = Number(incomeAmount.textContent) + Number(amount.value);

            balance.textContent = Number(balance.textContent) + Number(amount.value);

        }

        else
        {
            let emptyMessage = document.getElementById("emptyMessage")
            emptyMessage.textContent = "";

            transactionList.textContent = "SAALEE GAREEB"
            
            this.reset();

            return;
        }

        transactions.push(transaction);

        let emptyMessage = document.getElementById("emptyMessage")
        emptyMessage.textContent = "";

        let li = document.createElement("li");
        li.textContent = description.value;

        transactionList.appendChild(li);

    this.reset();
});

document.getElementById("incomeBtn").addEventListener("click", function(){

    transactionList.textContent = "";

    let income = transactions.filter(function(incomeTransaction) {
        return incomeTransaction.transactionType === "income"
    })

    income.forEach(incomeTransaction => {

        let li = document.createElement("li");

        li.textContent = incomeTransaction.description;

        transactionList.appendChild(li)
    });

})

document.getElementById("expenseBtn").addEventListener("click", function(){

    transactionList.textContent = "";

    let expense = transactions.filter(function(expenseTransaction) {
        return expenseTransaction.transactionType === "expense"
    })

    expense.forEach(expenseTransaction => {

        let li = document.createElement("li");

        li.textContent = expenseTransaction.description;

        transactionList.appendChild(li)
    });
    
})

document.getElementById("allBtn").addEventListener("click", function(){

    transactionList.textContent = "";

    transactions.forEach(transaction => {

        let li = document.createElement("li");

        li.textContent = transaction.description;

        transactionList.appendChild(li);

    });
    
})