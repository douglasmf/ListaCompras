import styled from 'styled-components';
import { theme } from '../../themes/Theme';

export const Overlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
`;

export const ModalContainer = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.primary};
  padding: 2rem;
  border-radius: 16px;
  width: 90%;
  max-width: 500px;

  h2 { margin-bottom: 1.5rem; color: ${theme.colors.primary}; }
  
  .modal-actions {
    display: flex;
    gap: 1rem;
    margin-top: 1.5rem;
    justify-content: flex-end;
  }
`;

export const InputGroup = styled.div`
  display: flex; flex-direction: column; gap: 0.5rem;
  label { font-size: 0.75rem; color: ${theme.colors.textSecondary}; text-transform: uppercase; }
  input {
    background: ${theme.colors.surfaceLight};
    border: 1px solid ${theme.colors.border};
    padding: 0.8rem; border-radius: 8px; color: white;
  }
`;

export const InputsNumberGroup = styled.div`
  display: flex; 
  justify-content: space-between;

`;

interface ButtonProps {
  variant?: 'primary' | 'danger';
}

export const ActionButton = styled.button<ButtonProps>`
  background: ${props => props.variant === 'danger' ? theme.colors.danger : theme.colors.primary};
  color: ${props => props.variant === 'danger' ? 'white' : 'black'};
  border: none; padding: 0.8rem 1.2rem; border-radius: 8px; font-weight: bold; cursor: pointer;
  &:hover { opacity: 0.8; }
`;