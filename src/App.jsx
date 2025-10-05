import { useState } from "react";
import "./App.css";
import ThemeToggler from "./components/ThemeToggler";
import UserDetails from "./components/UserDetails";

function App() {
  const [theme, setTheme] = useState("light");

  const handleThemeToggle = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const users = [
    { id: 1, name: "Mari", age: 17, job: "Auxiliar de TI" },
    { id: 2, name: "Alisson", age: 22, job: "Desenvolvedor" },
    { id: 3, name: "Ana", age: 19, job: "Designer" },
    { id: 4, name: "Pedro", age: 15, job: "Aprendiz" },
  ];

  return (
    <div className={`App ${theme}`}>
      <h1>🚀 Nosso App com Tema Dinâmico 🚀</h1>
      <p>
        Este App inteiro muda de cor porque o estado 'theme' vive aqui no topo,
        no componente App.jsx.
      </p>

      <ThemeToggler theme={theme} handleThemeToggle={handleThemeToggle} />

      <hr />

      <h2>👥 Lista de Usuários</h2>
      {users.map((user) => (
        <UserDetails
          key={user.id}
          name={user.name}
          age={user.age}
          job={user.job}
        />
      ))}
    </div>
  );
}

export default App;
