import React from 'react';
import { useModal } from '../../context/ModalContext.jsx';
import AlertModal from './AlertModal.jsx';
import ConfirmModal from './ConfirmModal.jsx';
import InputModal from './InputModal.jsx';

// ModalRoot listens to the current modal state from the ModalContext and
// renders the appropriate modal component. Modals are rendered outside
// the main routing context so they can overlay other content.
export default function ModalRoot() {
  const { modalState } = useModal();
  const { type, props } = modalState;

  if (!type) return null;

  switch (type) {
    case 'alert':
      return <AlertModal {...props} />;
    case 'confirm':
      return <ConfirmModal {...props} />;
    case 'input':
      return <InputModal {...props} />;
    default:
      return null;
  }
}