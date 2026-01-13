import styled from 'styled-components';
import { theme } from '../../themes/Theme';

export const FormContainer = styled.form`
  background: ${theme.colors.surface};
  padding: 1.5rem;
  border-radius: 16px;
  margin-bottom: 3rem;
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: 2fr 1fr 1fr auto;
    align-items: flex-end;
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

interface ButtonProps {
  variant?: 'primary' | 'danger';
}

export const ActionButton = styled.button<ButtonProps>`
  background: ${props => props.variant === 'danger' ? theme.colors.danger : theme.colors.primary};
  color: ${props => props.variant === 'danger' ? 'white' : 'black'};
  border: none; padding: 0.8rem 1.2rem; border-radius: 8px; font-weight: bold; cursor: pointer;
  &:hover { opacity: 0.8; }
`;