import { Provider } from 'react-redux'
import {Header} from './template/Header'
import { MainContent } from './template/MainContent'
import { store } from './store'


function App() {
  
  return (
    <Provider store={store}>
      <div className='container'>
        <Header/>
        <MainContent/>
      </div>
    </Provider>
  )
}

export default App
