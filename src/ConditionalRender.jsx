import { useState } from "react";
const ConditionalRender = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h2>Renderização Condicional</h2>
      {/* Se estiver logado, mostra a mensagem de boas-vindas */}
      {isLoggedIn && <p>✅ Bem-vindo de volta, usuário!</p>}
      {/* Se NÃO estiver logado, mostra a mensagem de login */}
      {!isLoggedIn && <p>❌ Por favor, faça o login.</p>}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
};

export default ConditionalRender;
