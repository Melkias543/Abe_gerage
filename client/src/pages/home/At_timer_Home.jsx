import React from 'react'
import style from './home.module.css'
import moduleName from '../../assets/images/timer.png'
function At_timer_Home() {
  return (
    <div className={style.quality_Service}>
      <div className={style.left}>
        <div>
          <h1>Quality Service And Customer Satisfaction !!</h1>
          <p>
            We utilize the most recent symptomatic gear to ensure your vehicle
            is fixed or adjusted appropriately and in an opportune manner. We
            are an individual from Professional Auto Service, a first class
            execution arrange, where free assistance offices share shared
            objectives of being world-class car administration focuses.
          </p>
        </div>
      </div>
      <div className={style.right}>
        <img src={moduleName} alt="" />
      </div>
    </div>
  );
}

export default At_timer_Home
