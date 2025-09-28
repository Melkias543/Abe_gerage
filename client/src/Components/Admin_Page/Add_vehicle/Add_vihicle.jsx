import React from 'react'
import style from './add_vehicle.module.css'
import { FaEdit } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { RxCross2 } from "react-icons/rx";

function Add_vihicle() {
  return (
    <div>
      <div className={style.AddEmployee}>
        {/* <div className={style.Info}>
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
        <div className={style.overide}>
          <RxCross2 />
        </div> */}
      
        <div className={style.AddEmployee_form_containi}>
          <h1> Add New Vehicle</h1>
          <form className={style.AddEmployee_form_containiar_form}>
            <input type="email" placeholder="Vehicle Year" />
            <input type="text" placeholder="Vehicle Make" />
            <input type="text" placeholder="Vehicle Model" />
            <input type="text" placeholder="Vehicle Type" />

            <input type="text" placeholder="Vehicle Tag" />
            <input type="text" placeholder="Vehicle Serial" />
            <input type="text" placeholder="Vehicle Color" />

            <button type="submit"> Add Vehicle</button>
          </form>
        </div>
        {/* <div className={style.End}>
          <div className={style.vehicle_Info_circle}>Orders</div>
          <div>
            <h5> Orders of Melkias</h5>

            <p>Orders Displayed Here</p>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default Add_vihicle
