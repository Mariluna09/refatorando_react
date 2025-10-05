import { useState } from "react";
const ManageData = () => { let someData = 10;

 const [anotherNumber, setAnotherNumber] = useState(15);

 // Função para manipular a mudança da variável
 const handleVariableChange = () => {
   someData = 15;
   console.log("Novo valor da variável (só no console):", someData);
 };

 // Função para manipular a mudança do state
 const handleStateChange = () => {
   setAnotherNumber(25);
 };

 return (
   <div>
     <h2>Gerenciamento de Dados</h2>
     <div>
       <p>Valor da variável: {someData}</p>
       <button onClick={handleVariableChange}>Mudar variável</button>
     </div>
     <div>
       <p>Valor do state: {anotherNumber}</p>
       <button onClick={handleStateChange}>Mudar state</button>
     </div>
   </div>
 );
};

export default ManageData;