import { useState } from 'react';
import { useAppDispatch } from '../../store/hooks';
import { add } from '../../store/slices/productSlice';
import * as S from './styles';


export const FormCadastro = () => {
  const [nome, setNome] = useState('');
  const [qtd, setQtd] = useState(1);
  const [valor, setValor] = useState(0);
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!nome || valor <= 0) || qtd <= 0) return alert('Por favor, preencha todos os campos corretamente.');

    dispatch(add(nome, qtd, valor));

    // Limpar formulário
    setNome('');
    setQtd(1);
    setValor(0);
  };

  
  return (
    <S.FormContainer onSubmit={handleSubmit}>
        <S.InputGroup>
        <label>Produto</label>
        <input 
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        </S.InputGroup>
        <S.InputGroup>
        <label>Qtd</label>
        <input 
          type="number"
          value={qtd}
          onChange={(e) => setQtd(Number(e.target.value))}
        />
        </S.InputGroup>
        <S.InputGroup>
        <label>Valor</label>
        <input 
          type="number"
          value={valor}
          onChange={(e) => setValor(Number(e.target.value))}
          step="0.01"
        />
        </S.InputGroup>
        <S.ActionButton type="submit">Adicionar</S.ActionButton>
    </S.FormContainer>
  )
}
