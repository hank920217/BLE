import React from 'react';
import { useModal } from '../../context/ModalContext.jsx';
import '../../styles/modal.css';

// ConfirmModal prompts the user for confirmation. Both confirm and cancel
// actions will close the modal. If provided, `onConfirm` is called when
// the confirm button is clicked, and `onCancel` when the cancel button is clicked.
export default function ConfirmModal({ title = '確認', message, onConfirm, onCancel }) {
  const { closeModal } = useModal();

  const handleConfirm = () => {
    closeModal();
    if (onConfirm) onConfirm();
  };

  const handleCancel = () => {
    closeModal();
    if (onCancel) onCancel();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="modal-title">{title}</h2>
        <div className="modal-message">{message}</div>
        <div className="modal-actions">
          <button className="modal-button" onClick={handleConfirm}>
            確認
          </button>
          <button className="modal-button secondary" onClick={handleCancel}>
            取消
          </button>
        </div>
      </div>
    </div>
  );
}