import styled from "styled-components";

export const MainContainer = styled.main`
  flex: 1; /* Ocupa o resto da tela abaixo do Header */
  display: flex;
  flex-direction: column;
  min-height: 0; /* ESSENCIAL: Permite que os filhos (lista) encolham */
  overflow: hidden; /* Garante que o main não transborde */
`;