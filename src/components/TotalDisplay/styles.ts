import styled from 'styled-components';
import { theme } from '../../themes/Theme';

export const TotalDisplay = styled.div`
  text-align: right;
  padding: 1.5rem 0;
  border-top: 1px solid ${theme.colors.border};
  font-size: 1.5rem;
  background-color: ${theme.colors.background}; /* Garante que não fique transparente */
  span { color: ${theme.colors.primary}; font-weight: 800; }
`;