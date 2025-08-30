document.addEventListener("DOMContentLoaded", () => {
    const expenseForm = document.getElementById("expense-form");
    const expensesTableBody = document.querySelector("#expenses-table tbody");


    let expenses = [];

    
    expenseForm.addEventListener("submit" , (event) => {
        event.preventDefault();

        const amount = parseFloat(document.getElementById("amount").value);
        const category = document.getElementById("category").value;
        const date = document.getElementById("date").value;

        const expense = { amount , category , date };
        expenses.push(expense);
        addExpenseToTable(expense);
        updateTotals();

        expenseForm.reset();
    });

    function addExpenseToTable(expense) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.amount.toFixed(2)}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
        `;

        expensesTableBody.appendChild(row);
    }
});

