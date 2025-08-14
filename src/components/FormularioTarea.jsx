import React, { useState } from 'react';
import './FormularioTarea.css';


export const FormularioTarea = () => {
  
  const [lista, setLista] = useState([]);

  const [contador , setContador] = useState(0);
  const [valor , setValor] = useState('');
  const [llave, setLlave] = useState(true);


  const buttonClicked = () => {
    setContador(contador = contador + 1);

    setLlave(llave);

    setLista([...lista,{llave,valor}]);
  };

  const onChange = () => {
    setValor(valor);
  }

  return (
    
    <div>

      <h2>Lista de Tareas</h2>

     <label>  
      Escribe una tarea : 
      <input type="text" value={valor} onChange={onChange} />
      <button
        onClick={buttonClicked}
      >
        Agregar
      </button>

      
    </label>
    <p>lista</p>
    <p>Total : contador tareas</p>
    </div>
  );
  //
};

//useEffect
//useContext