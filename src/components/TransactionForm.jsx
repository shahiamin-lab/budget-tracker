import React, { useState } from 'react';

function TransactionForm({ addTransaction }) {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!description || !amount) return alert("Enter valid data");
        addTransaction({ id: Date.now(), description, amount: +amount });
        setDescription('');
        setAmount('');
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={e => setDescription(e.target.value)}
            />
            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
            />
            <button type="submit">Add Transaction</button>
        </form>
    );
}

export default TransactionForm;
