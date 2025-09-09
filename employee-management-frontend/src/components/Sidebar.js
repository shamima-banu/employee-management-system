import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const styles = {
    sidebar: {
      width: '200px',
      backgroundColor: '#f5f5f5',
      height: '100vh',
      padding: '20px',
      position: 'fixed',
      top: 0,
      left: 0,
    },
    logo: {
      color: '#007bff',
      fontWeight: 'bold',
      fontSize: '24px',
      marginBottom: '30px',
    },
    menu: {
      listStyle: 'none',
      padding: 0,
    },
    menuItem: {
      marginBottom: '20px',
    },
    link: {
      textDecoration: 'none',
      color: '#333',
      fontSize: '16px',
    },
    activeLink: {
      color: '#007bff',
      fontWeight: 'bold',
    },
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>RS–TECH</h2>
      <ul style={styles.menu}>
        <li style={styles.menuItem}>
          <NavLink
            to="/"
            style={({ isActive }) =>
              isActive ? { ...styles.link, ...styles.activeLink } : styles.link
            }
          >
            Dashboard
          </NavLink>
        </li>
        <li style={styles.menuItem}>
          <NavLink
            to="/employees"
            style={({ isActive }) =>
              isActive ? { ...styles.link, ...styles.activeLink } : styles.link
            }
          >
            Employee
          </NavLink>
        </li>
        <li style={styles.menuItem}>
          <NavLink
            to="/calendar"
            style={({ isActive }) =>
              isActive ? { ...styles.link, ...styles.activeLink } : styles.link
            }
          >
            Calendar
          </NavLink>
        </li>
        <li style={styles.menuItem}>
          <NavLink
            to="/messages"
            style={({ isActive }) =>
              isActive ? { ...styles.link, ...styles.activeLink } : styles.link
            }
          >
            Messages
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
