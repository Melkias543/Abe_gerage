import React from 'react'
import styles from "./header.module.css";
import Top from './top/Top';
import logo from '../../assets/images/logo.png'
import { Link } from "react-router-dom";
function Header() {
  return (
    <div>
      <div>
        <Top />
      </div>
      <div className={styles.header}>
        <div className={styles.logo}>
          <img src={logo} alt="logo" />
        </div>
        <div className={styles.header_List}>
          <ul className={styles.list}>
            <Link to="/">
              <li>HOME</li>
            </Link>
            <Link to="/about">
              <li>ABOUT US</li>
            </Link>
            <Link to="/services">
              <li>SERVICE</li>
            </Link>
            <Link to="/contacts">
              <li>CONTACT US</li>
            </Link>
            <Link to="/contacts">
              <li>DYNAMIC</li>
            </Link>
          </ul>
          <Link to="/login">
            <button>LOGIN</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Header
