import { useState } from "react"
import Saludo from "./components/Saludo"
import SaludoForm from "./components/SaludoForm"

function App() {

    const[resultado, setResultado] = useState("")

    const handleSubmit = (nombre)=>{
      setResultado(nombre);
    }
  
  return <>

    <SaludoForm onSubmit={handleSubmit}></SaludoForm>
    <Saludo nombre={resultado}></Saludo>

  </>

}

export default App
