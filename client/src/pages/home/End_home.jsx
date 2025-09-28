import React from 'react'
import style from './home.module.css'
import { IoIosPlayCircle } from "react-icons/io";
function End_home() {
  return (
    <div className={style.to_End}>
      <div className={style.to_End_div}>
        <h3>Working since 1992</h3>
        <h1>We are leader in Car Mechanical Work</h1>
        <div className={style.to_End_div_div}>
          <span>
          
            <IoIosPlayCircle size={50} />
          </span>
          <div>
            <p>WATCH INTRO VIDEO </p>
            <p>ABOUT US</p>
          </div>
          <div></div>
        </div>
      </div>
    </div>
  );
}

export default End_home
