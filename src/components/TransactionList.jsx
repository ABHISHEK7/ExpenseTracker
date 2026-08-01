import React, { useState } from 'react';
import TransactionItem from './TransactionItem.jsx';

export default function TransactionList({ transactions, onEdit, onDelete }) {
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const requestDelete = (id) => setPendingDeleteId(id);
  const confirmDelete = () => {
    onDelete(pendingDeleteId);
    setPendingDeleteId(null);
  };
  const cancelDelete = () => setPendingDeleteId(null);

  if (transactions.length === 0) {
    return <p className="tx-list__empty">No transactions match your filters.</p>;
  }

  return (
    <>
      <ul className="tx-list">
        {transactions.map((t) => (
          <TransactionItem
            key={t.id}
            transaction={t}
            onEdit={onEdit}
            onDelete={requestDelete}
          />
        ))}
      </ul>

      {pendingDeleteId && (
        <div className="confirm-overlay" onClick={cancelDelete}>
          <div className="confirm-dialog" onClick={(e) => e.stopPropagation()}>
            <p>Delete this transaction? This can't be undone.</p>
            <div className="confirm-dialog__actions">
              <button className="btn btn--secondary" onClick={cancelDelete}>
                Cancel
              </button>
              <button className="btn btn--danger" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
