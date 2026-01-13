import { useAppSelector } from '../../store/hooks';
import { selectTotalValue } from '../../store/selectors/productsSelector';
import * as S from './styles';

export const TotalDisplay = () => {
  const total = useAppSelector(selectTotalValue);

  return (
    <S.TotalDisplay>
      Total: <span>R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
    </S.TotalDisplay>
  );
};
