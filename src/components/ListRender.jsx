import { useState } from "react";

const ListRender = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Matheus", age: 31 },
    { id: 2, name: "Jones", age: 19 },
    { id: 3, name: "Scorpion", age: 201 },
  ]);

  const [newUser, setNewUser] = useState("");

  const deleteRandom = () => {
    const randomNumber = Math.floor(Math.random() * (users.length + 1));
    setUsers((prevUsers) =>
      prevUsers.filter((user) => randomNumber !== user.id)
    );
  };

  const addUser = () => {
    if (newUser.trim() === "") return; // Não adiciona se o nome estiver vazio
    const newUserObject = {
      id: Math.random(), // Em apps reais, o ID viria do banco de dados
      name: newUser,
      age: Math.floor(Math.random() * 60) + 18, // Idade aleatória
    };
    setUsers((prevUsers) => [...prevUsers, newUserObject]);
    setNewUser(""); // Limpa o input
  };

  return (
    <div>
      <h2>Renderização de Listas</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age} anos
          </li>
        ))}
      </ul>
      <div>
        <input
          type="text"
          value={newUser}
          onChange={(e) => setNewUser(e.target.value)}
          placeholder="Digite um nome"
        />
        <button onClick={addUser}>Adicionar Usuário</button>
        <button onClick={deleteRandom}>Deletar Usuário Aleatório</button>
      </div>
    </div>
  );
};

export default ListRender;
