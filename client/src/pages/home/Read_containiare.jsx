import React from 'react'
import style from './home.module.css'
import { FaArrowRightLong } from "react-icons/fa6"; 

function Read_containiare() {
  return (
    <div className={style.red_wrapper}>
      <div className={style.Red}>
        <div>
          <h1>Schedule Your Appointment Today</h1>
          <p>Your Automotive Repair & Maintenance Service Specialist</p>
        </div>
        <div>
          <h1>1800.456.7890</h1>
        </div>
        <div>
        <button>APPOINTMENT <span><FaArrowRightLong/></span></button>
        </div>
      </div>
    </div>
  );
}

export default Read_containiare
