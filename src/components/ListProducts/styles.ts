import styled from 'styled-components';
import { theme } from '../../themes/Theme';

export const ListContainer = styled.div`
  flex: 1; /* Faz a lista ocupar todo o espaço disponível entre o form e o total */
  overflow-y: auto; /* Habilita o scroll apenas aqui */
  padding-right: 0.5rem; /* Espaço para a barra de scroll */
  margin-bottom: 1rem;

  /* Customização básica da barra de rolagem (opcional) */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.border};
    border-radius: 10px;
  }
`;

export const ListItem = styled.div`
  background: ${theme.colors.surface};
  margin-bottom: 0.8rem;
  padding: 1.2rem;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid ${theme.colors.border};

  .details {
    h4 { margin: 0; font-size: 1.1rem; }
    p { margin: 4px 0 0; color: ${theme.colors.textSecondary}; font-size: 0.9rem; }
  }

  .actions {
    display: flex; gap: 0.5rem;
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