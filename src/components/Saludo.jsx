import React from 'react'

function Saludo(props) {
  if (!props.nombre) {
    return <></>
  }
  return (<div className='alert alert-info'>
    <h1>Hola, como estas?</h1>
    <h3>{props.nombre}</h3>
  </div>
  )
}
export default Saludo
