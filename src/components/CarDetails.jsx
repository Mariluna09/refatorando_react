// Props nos permitem passar valores de um componente pai para um filho
// Podemos desestruturar as props para facilitar o uso
const CarDetails = ({ brand, km, color, isNew }) => {
  return (
    <div>
      {" "}
      <h2>Detalhes do carro:</h2>{" "}
      <ul>
        {" "}
        <li>Marca: {brand}</li> <li>Kilometragem: {km}</li>{" "}
        <li>Cor: {color}</li>{" "}
      </ul>{" "}
      {/* Lógica interna baseada em uma prop */}{" "}
      {isNew && <p>🎉 Este carro é novo! 🎉</p>}{" "}
    </div>
  );
};
export default CarDetails;
