import React from 'react';
import { useModal } from '../../context/ModalContext.jsx';
import '../../styles/modal.css';

// AlertModal displays a simple message to the user. When the confirm button
// is clicked, it closes the modal and optionally calls `onConfirm`.
export default function AlertModal({ title = '提示', message, onConfirm }) {
  const { closeModal } = useModal();

  const handleConfirm = () => {
    closeModal();
    if (onConfirm) onConfirm();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="modal-title">{title}</h2>
        <div className="modal-message">{message}</div>
        <button className="modal-button" onClick={handleConfirm}>
          確認
        </button>
      </div>
    </div>
  );
}