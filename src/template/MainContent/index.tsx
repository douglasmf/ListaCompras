import { FormCadastro } from "../../components/FormCadastro"
import { SearchBar } from "../../components/SearchBar"
import { ListProducts } from "../../components/ListProducts"
import { ModalEdit } from "../../components/ModalEdit";
import { TotalDisplay } from "../../components/TotalDisplay"
import { useAppSelector } from "../../store/hooks";
import { selectEditProduct } from "../../store/selectors/productsSelector";
import * as S from './styles';



export const MainContent = () => {
  const productToEdit = useAppSelector(selectEditProduct);
  return (
    <S.MainContainer>
        <SearchBar/>
        <FormCadastro/>
        <ListProducts/>
        {productToEdit && <ModalEdit/>}
        <TotalDisplay/>
    </S.MainContainer>
  )
}
