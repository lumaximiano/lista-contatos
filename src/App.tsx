import { Provider } from 'react-redux'
import { store } from './store'
import { GlobalStyle } from './styles/GlobalStyles'
import ListaDeContatos from './pages/ListaDeContatos'
import styled from 'styled-components'

const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
`

function App() {
  return (
    <Provider store={store}>
      <GlobalStyle />
      <Container>
        <ListaDeContatos />
      </Container>
    </Provider>
  )
}

export default App