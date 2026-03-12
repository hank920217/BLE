import React, { useState, useRef, useEffect } from 'react';
import { useModal } from '../../context/ModalContext.jsx';
import '../../styles/modal.css';

// InputModal prompts the user to enter a value. The modal includes a
// text input and a confirm button. When confirmed, the input value is
// passed to the provided onConfirm callback.
export default function InputModal({ title = '輸入', message, placeholder = '', onConfirm }) {
  const { closeModal } = useModal();
  const [value, setValue] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus the input automatically when the modal opens
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleConfirm = () => {
    closeModal();
    if (onConfirm) onConfirm(value.trim());
    setValue('');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="modal-title">{title}</h2>
        {message && <div className="modal-message">{message}</div>}
        <input
          ref={inputRef}
          className="modal-input"
          type="password"
          placeholder={placeholder}
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        <button className="modal-button" onClick={handleConfirm}>
          確認
        </button>
      </div>
    </div>
  );
}