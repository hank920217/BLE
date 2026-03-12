// Proxy hook to access the modal context.
import { useContext } from 'react';
import { ModalContext } from '../context/ModalContext.jsx';

export default function useModal() {
  return useContext(ModalContext);
}