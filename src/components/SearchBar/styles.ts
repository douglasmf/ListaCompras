import styled from "styled-components";
import { theme } from "../../themes/Theme";

export const SearchContainer = styled.div`
  margin-bottom: 2rem;

  input {
    width: 100%;
    padding: 1rem;
    background: ${theme.colors.surface};
    border: 1px solid ${theme.colors.border};
    border-radius: 12px;
    color: white;
    font-size: 1rem;
    transition: all 0.2s ease; 

    &:focus {
      outline: none; 
      border-color: ${theme.colors.primary};
      
      box-shadow: 0 0 0 1px ${theme.colors.primary}; 
    }
  }
`;