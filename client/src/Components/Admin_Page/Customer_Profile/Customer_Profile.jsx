import React, { useState } from 'react'
import style from './customerProfile.module.css'
import { FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import Add_vihicle from '../Add_vehicle/Add_vihicle';
function Customer_Profile() {
const [isopen, setIsopen] = useState(false)
console.log(isopen)
  return (
    <div>
      <div className={style.Info}>
        <div className={style.vehicle_Info_circle}>Info </div>
        <div className={style.vehicUser}>
          <h3>Customer: Melkias Teshoma</h3>
          <ul>
            <li>
              Email :<span>melkiasapo@gmail.com</span>
            </li>
            <li>
              Phone Numbers :<span>555-555-5555</span>
              <li>
                Active Customer :<span>Yes</span>
              </li>
              <li>
                Edit Customer Info :{" "}
                <Link>
                  <span>
                    <FaEdit />
                  </span>
                </Link>
              </li>
            </li>
          </ul>
        </div>
      </div>
      <div className={style.vehicle}>
        <div className={style.vehicle_Info_circle}>
          <p>Cars</p>
        </div>
        <div className={style.Avail_vehicle}>
          <h3>Vehicle of Melkias </h3>
          <p>No Vehicle Found</p>
        </div>
      </div>

      {!isopen && (
        <button
          onClick={() => setIsopen(!isopen)}
          className={style.Info_button}
        >
          Add New vehicle
        </button>
      )}

      {isopen && (
        <div className={style.ForOveride}>
          <div onClick={() => setIsopen(false)} className={style.overide}>
            <RxCross2 />
          </div>
          <div className={style.ForOveride}>
           
            <Add_vihicle />
          </div>
        </div>
      )}

      <div className={style.End}>
        <div className={style.vehicle_Info_circle}>Orders</div>
        <div>
          <h5> Orders of Melkias</h5>

          <p>Orders Displayed Here</p>
        </div>
      </div>
      {/* <div className={style.Info}>
        <div className={style.common}>Info</div>
        <div>
          <h1>Customer:Melkias Teshome</h1>
        </div>
        <ul>
          <li>Email: <span>melkias@apogmaoil.com</span></li>
          <li>Phone Number: <span>melkias@apogmaoil.com</span></li>
          <li>Active Customer: <span>melkias@apogmaoil.com</span></li>
          <li>Email: <span>melkias@apogmaoil.com</span></li>
        
        </ul>
      </div>
      <div className={style.cars}>
        <div className={style.common}>Cars</div>
        <div></div>
      </div>
      <div className={style.order}>
        <div className={style.common}>Order</div>
        <div></div>
      </div> */}
    </div>
  );
}

export default Customer_Profile
