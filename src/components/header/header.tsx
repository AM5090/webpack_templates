import React from "react";
import "./header.scss";

export interface Menu {
  id: number;
  menuItem: string;
}

interface HeaderProps {
  menu: Menu[];
}

function Header({ menu }: HeaderProps) {
  return (
    <header>
      <nav>
        <ul className="menuList">
          {menu.map((item) => (
            <li key={item.id}>{item.menuItem}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
