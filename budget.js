let transactions = JSON.parse(localStorage.getItem('budgetData')) || [];

function calculateMoney() {
    const list = document.getElementById('history');
    const balanceDisplay = document.getElementById('total-balance');
    const incomeDisplay = document.getElementById('total-income');
    const expenseDisplay = document.getElementById('total-expense');

    list.innerHTML = "";
    let total = 0;
    let income = 0;
    let expense = 0;

    transactions.forEach((t, index) => {
        const amount = parseFloat(t.amount);
        total += amount;
        
        if (amount > 0) income += amount;
        else expense += Math.abs(amount);

        const item = document.createElement('div');
        item.className = "history-item";
        item.innerHTML = `
            <span>${t.desc}</span>
            <span class="${amount > 0 ? 'income-text' : 'expense-text'}">
                ${amount > 0 ? '+' : '-'}₱${Math.abs(amount).toFixed(2)}
            </span>
        `;
        list.appendChild(item);
    });

    balanceDisplay.innerText = `₱${total.toFixed(2)}`;
    incomeDisplay.innerText = `₱${income.toFixed(2)}`;
    expenseDisplay.innerText = `₱${expense.toFixed(2)}`;
    
    localStorage.setItem('budgetData', JSON.stringify(transactions));
}

function addTransaction() {
    const desc = document.getElementById('desc').value;
    const amountVal = document.getElementById('amount').value;
    const type = document.getElementById('type').value;

    if (!desc || !amountVal) return alert("Please fill in all fields!");

    let finalAmount = parseFloat(amountVal);
    if (type === 'expense') {
        finalAmount = -Math.abs(finalAmount);
    }

    transactions.push({ desc, amount: finalAmount });
    
    document.getElementById('desc').value = "";
    document.getElementById('amount').value = "";
    calculateMoney();
}

function clearAll() {
    if(confirm("Are you sure you want to clear all data?")) {
        transactions = [];
        calculateMoney();
    }
}

window.onload = calculateMoney;