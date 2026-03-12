import React, { createContext, useContext, useState } from 'react';

// ModalContext provides functions to open and close different types of modals.
// Consumers can call `showAlertModal`, `showConfirmModal` or `showInputModal`
// with appropriate properties. The currently active modal is stored in
// `modalState` and rendered by the ModalRoot component.

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  // modalState holds the current modal type and its props. When type is null
  // no modal is shown.
  const [modalState, setModalState] = useState({ type: null, props: {} });

  // Close any open modal
  const closeModal = () => {
    setModalState({ type: null, props: {} });
  };

  // Display an alert modal. Only a title and message are required.
  const showAlertModal = ({ title, message, onConfirm }) => {
    setModalState({ type: 'alert', props: { title, message, onConfirm } });
  };

  // Display a confirmation modal. Accepts an onConfirm callback which will
  // be invoked when the user confirms.
  const showConfirmModal = ({ title, message, onConfirm }) => {
    setModalState({ type: 'confirm', props: { title, message, onConfirm } });
  };

  // Display an input modal. Accepts an onConfirm callback that receives
  // the input value when the user submits.
  const showInputModal = ({ title, message, placeholder, onConfirm }) => {
    setModalState({ type: 'input', props: { title, message, placeholder, onConfirm } });
  };

  return (
    <ModalContext.Provider
      value={{
        modalState,
        closeModal,
        showAlertModal,
        showConfirmModal,
        showInputModal
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export const useModal = () => useContext(ModalContext);