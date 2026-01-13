import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectFilteredProducts } from '../../store/selectors/productsSelector';
import { remove, initialEdit } from '../../store/slices/productSlice';
import * as S from './styles';

export const ListProducts = () => {
  const dispatch = useAppDispatch();
  const searchTerm = useAppSelector(state => state.products.searchTerm);
  const products = useAppSelector(state => selectFilteredProducts(state, searchTerm));

  return (
    <S.ListContainer>
      {products.map(product => (
        <S.ListItem key={product.id}>
          <div className="details">
            <h4>{product.nome}</h4>
            <p>Qtd: {product.qtd} • R$ {product.valor.toFixed(2)}</p>
          </div>
          <div className="actions">
            <S.ActionButton onClick={() => dispatch(initialEdit(product))}>
              Editar
            </S.ActionButton>
            <S.ActionButton variant="danger" onClick={() => dispatch(remove(product))}>
              Excluir
            </S.ActionButton>
          </div>
        </S.ListItem>
      ))}
    </S.ListContainer>
  )
}
