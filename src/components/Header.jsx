
import React from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="navbar bg-base-100 shadow-lg w-full">
      <div className="container mx-auto">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">Світлофори</a>
        </div>
        <nav className="flex-none">
          <ul className="menu menu-horizontal px-1 gap-2">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => 
                  isActive ? 'btn btn-primary' : 'btn btn-ghost'
                }
                end 
              >
                Головна (Завдання)
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/horizontal"
                className={({ isActive }) => 
                  isActive ? 'btn btn-primary' : 'btn btn-ghost'
                }
              >
                Горизонтальний світлофор
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/vertical"
                className={({ isActive }) => 
                  isActive ? 'btn btn-primary' : 'btn btn-ghost'
                }
              >
                Вертикальний світлофор
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;