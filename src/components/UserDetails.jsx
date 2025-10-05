const UserDetails = ({ name, age, job }) => {
    return (
      <div className="user-card">
        <h2>{name}</h2>
        <p>Idade: {age}</p>
        <p>Profissão: {job}</p>
  
        {/* Renderização condicional: pode dirigir se idade >= 18 */}
        {age >= 18 ? (
          <p className="ok">✅ Pode tirar carteira de motorista!</p>
        ) : (
          <p className="nope">❌ Ainda não pode dirigir.</p>
        )}
      </div>
    );
  };
  
  export default UserDetails;
  