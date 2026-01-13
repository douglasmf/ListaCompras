import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setSearchTerm } from '../../store/slices/productSlice';
import * as S from './styles';

export const SearchBar = () => {
  const dispatch = useAppDispatch();
  const term = useAppSelector(state => state.products.searchTerm);
  return (
    <S.SearchContainer>
      <input 
        type="text" 
        placeholder="Buscar produto na lista..." 
        value={term}
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      />
    </S.SearchContainer>
  )
}
