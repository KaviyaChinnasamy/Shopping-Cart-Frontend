import React from "react";
import Login from "./components/Login";
import ItemList from "./components/ItemList";

function App() {
  const token = localStorage.getItem("token");
  return token ? <ItemList /> : <Login />;
}

export default App;
