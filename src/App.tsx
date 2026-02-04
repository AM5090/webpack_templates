import React from "react";
import Header, { type Menu } from "./components/header/header";
import Card from "./components/card/card";

function App() {
  const menu: Menu[] = [
    {
      id: 1,
      menuItem: "first",
    },
    {
      id: 2,
      menuItem: "second",
    },
    {
      id: 3,
      menuItem: "three",
    },
  ];

  return (
    <>
      <Header menu={menu} />
      <div>
        <div>App Component</div>
        <h1>New information in my first page</h1>
      </div>
      <Card />
    </>
  );
}

export default App;
