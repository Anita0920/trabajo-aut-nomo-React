import { useRef } from 'react'

function Formulario() {
  const inputRef = useRef()

  const enfocar = () => {
    inputRef.current.focus()
  }

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Escribe aquí" />
      <button onClick={enfocar}>Enfocar</button>
    </div>
  )
}

export default Formulario
