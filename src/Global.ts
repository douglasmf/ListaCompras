import { createGlobalStyle } from 'styled-components';
import { theme } from './themes/Theme';
export const Global = createGlobalStyle`
    *{
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
    background-color: ${theme.colors.background};
    color: ${theme.colors.textPrimary};
    font-family: 'Inter', system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    height: 100vh;
    overflow: hidden;
  }

  .container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 1.5rem 1rem;
    height: 100vh;
    display: flex;
    flex-direction: column;
  }
`;