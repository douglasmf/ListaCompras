import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { saveEdit, cancelEdit } from '../../store/slices/productSlice';
import * as S from './styles';

export const ModalEdit = () => {
    const dispatch = useAppDispatch();
    const productToEdit = useAppSelector(state => state.products.editProduct);

    const [nome, setNome] = useState('');
    const [qtd, setQtd] = useState(0);
    const [valor, setValor] = useState(0);

    useEffect(() => {
        if (productToEdit) {
        setNome(productToEdit.nome);
        setQtd(productToEdit.qtd);
        setValor(productToEdit.valor);
        }
    }, [productToEdit]);

    if (!productToEdit) return null;

    const handleSave = () => {
        if ((!nome || valor <= 0) || qtd <= 0) return alert('Por favor, preencha todos os campos corretamente.');
        
        dispatch(saveEdit({
        id: productToEdit.id,
        nome,
        qtd,
        valor
        }));
    };
  return (
    <S.Overlay>
        <S.ModalContainer>
        <h2>Editar Produto</h2>
        <S.InputGroup style={{marginBottom: '1rem'}}>
            <label>Nome</label>
            <input 
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                />
        </S.InputGroup>
        <S.InputsNumberGroup>
            <S.InputGroup>
                <label>Quantidade</label>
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
                />
            </S.InputGroup>
        </S.InputsNumberGroup>
        <div className="modal-actions">
            <S.ActionButton 
                variant='danger'
                onClick={() => dispatch(cancelEdit())}
            >
                Cancelar
            </S.ActionButton>
            <S.ActionButton onClick={handleSave}>Salvar Alterações</S.ActionButton>
        </div>
        </S.ModalContainer>
    </S.Overlay>
  )
}
