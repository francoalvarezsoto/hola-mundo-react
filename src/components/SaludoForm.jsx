import React, { useState } from 'react'

function SaludoForm({onSubmit= (nombre)=>{}}) {

    const [nombre, setNombre] = useState();
    const handleClick = ()=>{
        onSubmit(nombre);
    };

    return (
        <div className='row'>
            <div className="mb3">
                <label htmlFor="nombreTxt">Nombre</label>
                <input type="text" id="nombreTxT" onChange={(e)=>setNombre(e.target.value)} className="form-control" value={nombre}/>
            </div>
            <div className="mb3">
                <button onClick={handleClick} className="btn btn-primary">Saludanding</button>
            </div>
        </div>
    )
}

export default SaludoForm
