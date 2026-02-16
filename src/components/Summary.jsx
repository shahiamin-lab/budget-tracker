import React from 'react';

function Summary({ transactions }) {
    const income = transactions
        .filter(t => t.amount > 0)
        .reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions
        .filter(t => t.amount < 0)
        .reduce((acc, t) => acc + t.amount, 0);
    const balance = income + expense;

    return (
        <div className="summary">
            <h2>Summary</h2>
            <p>Total Income: ${income}</p>
            <p>Total Expense: ${Math.abs(expense)}</p>
            <p>Balance: ${balance}</p>
        </div>
    );
}

export default Summary;
