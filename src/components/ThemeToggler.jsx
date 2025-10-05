const ThemeToggler = ({ theme, handleThemeToggle }) => {
  return (
    <div>
      {" "}
      <p>O tema atual é: {theme}</p>
      {/* O evento de clique ativa a função que veio do componente pai */}{" "}
      <button onClick={handleThemeToggle}>
        {" "}
        Mudar para tema {theme === "light" ? "dark" : "light"}{" "}
      </button>{" "}
    </div>
  );
};
export default ThemeToggler;
