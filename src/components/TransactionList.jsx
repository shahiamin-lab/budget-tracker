import React from 'react';

function TransactionList({ transactions, deleteTransaction }) {
    return (
        <ul className="transaction-list">
            {transactions.map(t => (
                <li key={t.id} className={t.amount >= 0 ? 'income' : 'expense'}>
                    {t.description}: ${t.amount}
                    <button onClick={() => deleteTransaction(t.id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
}

export default TransactionList;
