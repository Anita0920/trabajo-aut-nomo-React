import Contador from './Contador'
import Usuarios from './Usuarios'
import Formulario from './Formulario'
import { ProveedorTema, BotonTema } from './Tema'

function App() {
  return (
    <div style={{padding: '20px'}}>
      <h1>Ejemplos de Hooks en React</h1>
      <hr />
      <h2>useState</h2>
      <Contador />
      <hr />
      <h2>useEffect</h2>
      <Usuarios />
      <hr />
      <h2>useContext</h2>
      <ProveedorTema>
        <BotonTema />
      </ProveedorTema>
      <hr />
      <h2>useRef</h2>
      <Formulario />
    </div>
  )
}

export default App
