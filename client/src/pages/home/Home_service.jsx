import React from 'react'
import style from './home.module.css'

import { FaPlus } from "react-icons/fa6";
function Home_service() {
  return (
    <div>
      <div className={style.service}>
        <div>
          <h1>Our Featured Services</h1>
          <br />
          <p>
            Bring to the table win-win survival strategies to ensure proactive
            domination. At the end of the day, going forward, a new normal that
            has evolved from generation X is on the runway heading towards a
            streamlined cloud solution.
          </p>
        </div>

        <div className={style.Main_containiare}>
          <div className={style.common_For_containar}>
            <div>
              <h3>SERVICE AND REPAIRS </h3>
              <h1>Performance Upgrade</h1>
              <div className={style.p_btn}>
                <p>
                  READ MORE
                  <span>
                    <FaPlus size={20} />
                  </span>
                </p>
                images
              </div>
            </div>
          </div>
          <div className={style.common_For_containar}>
            <div>
              <h3>SERVICE AND REPAIRS </h3>
              <h1>Transmission Services</h1>
              <div className={style.p_btn}>
                <p>
                  READ MORE{" "}
                  <span>
                    <FaPlus size={20} />
                  </span>
                </p>
                images
              </div>
            </div>
          </div>
          <div className={style.common_For_containar}>
            <div>
              {" "}
              <h3>Service and Repairs </h3>
              <h1>Break Repair & Service</h1>
              <div className={style.p_btn}>
                <p>
                  READ MORE{" "}
                  <span>
                    <FaPlus size={20} />
                  </span>
                </p>
                images
              </div>
            </div>
          </div>

          <div className={style.common_For_containar}>
            <div>
              {" "}
              <h3>SERVICE AND REPAIRS </h3>
              <h1>Engine Service & Repair</h1>
              <div className={style.p_btn}>
                <p>
                  READ MORE
                  <span>
                    <FaPlus size={20} />
                  </span>
                </p>
                images
              </div>
            </div>
          </div>
          <div className={style.common_For_containar}>
            <div>
              {" "}
              <h3>SERVICE AND REPAIRS </h3>
              <h1>Tyre & Wheels</h1>
              <div className={style.p_btn}>
                <p>
                  READ MORE
                  <span>
                    <FaPlus size={20} />
                  </span>
                </p>
                images
              </div>
            </div>
          </div>
          <div className={style.common_For_containar}>
            <div>
              <h3>SERVICE AND REPAIRS </h3>
              <h1>Denting & Painting</h1>
              <div className={style.p_btn}>
                <p>
                  READ MORE
                  <span>
                    <FaPlus size={20} />
                  </span>
                </p>
                images
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home_service
