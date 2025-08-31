import { createContext, useContext, useState } from 'react'

const TemaContext = createContext()

export function ProveedorTema({ children }) {
  const [oscuro, setOscuro] = useState(false)
  const toggleTema = () => setOscuro(!oscuro)

  return (
    <TemaContext.Provider value={{ oscuro, toggleTema }}>
      {children}
    </TemaContext.Provider>
  )
}

export function BotonTema() {
  const { oscuro, toggleTema } = useContext(TemaContext)

  return (
    <button onClick={toggleTema} style={{
      background: oscuro ? 'black' : 'lightgray',
      color: oscuro ? 'white' : 'black',
      padding: '8px',
      borderRadius: '5px'
    }}>
      {oscuro ? 'Modo Claro' : 'Modo Oscuro'}
    </button>
  )
}
