import React from 'react'
import style from './home.module.css'
import car from '../../assets/images/car.png'
import { GrUserExpert } from "react-icons/gr";
import { MdPriceChange } from "react-icons/md";
import { FaWrench } from "react-icons/fa6";
import { TfiCup } from "react-icons/tfi";
import { TiTick } from "react-icons/ti";




function Additional_service_home() {
  return (
    <div className={style.leader}>
      <div className={style.Why_chose_us}>
        <h1>Why Choose Us</h1>
        <p>
          Bring to the table win-win survival strategies to ensure proactive
          domination. At the end of the day, going forward, a new normal that
          has evolved from generation heading towards.
        </p>
        <ul>
          <li>
            <span>
              <GrUserExpert size={50} />
            </span>
            Certified Expert Mechanics
          </li>
          <li>
            <span>
              <FaWrench size={50} />
            </span>{" "}
            Fast And Quality Service
          </li>
          <li>
            <span>
              <MdPriceChange size={50} />
            </span>
            Best Prices in Town
          </li>
          <li>
            <span>
              <TfiCup size={50} />
            </span>
            Awarded Workshop
          </li>
        </ul>
      </div>
      <div className={style.Additional_wrapper}>
        <h1>Addtional Services</h1>
        <div className={style.Additional_service}>
          <img src={car} alt="" />
          <ul>
            <li>
             
              <span><TiTick size={20}/></span>
              General Auto Repair & Maintenance
            </li>
            <li>  <span><TiTick size={20}/></span>  Transmission Repair & Replacement </li>
            <li>  <span><TiTick size={20}/></span>  Tire Repair and Replacement </li>
            <li>  <span><TiTick size={20}/></span> State Emissions Inspection </li>
            <li>  <span><TiTick size={20}/></span> Break Job / Break Services </li>
            <li>  <span><TiTick size={20}/></span> Electrical Diagnostics</li>
            <li>  <span><TiTick size={20}/></span>  Fuel System Repairs</li>
            <li>  <span><TiTick size={20}/></span>  Starting and Charging Repair</li>
            <li>  <span><TiTick size={20}/></span>  Steering and Suspension Work</li>
            <li>  <span><TiTick size={20}/></span>  Emission Repair Facility</li>
            <li>  <span><TiTick size={20}/></span>  Wheel Alignment </li>
            <li>  <span><TiTick size={20}/></span> Computer Diagaonstic Testing</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Additional_service_home
