import React from 'react'
import style from './home.module.css'
import { MdOutlineEmail } from "react-icons/md";
import Home_service from './Home_service';
import At_timer_Home from './At_timer_Home';
import Additional_service_home from './Additional_service_home';
import { FaCirclePlay } from "react-icons/fa6";
import End_home from './End_home';
import Read_containiare from './Read_containiare';
import Exprience from './Exprience';

function Home() {
  return (
    <div>
      <div className={style.banner}>
        <div className={style.banner_content}>
          <h3> Working since 1999 </h3>
          <h1> TuneUp Your Car </h1>
          <h1> To Next Level</h1>
          <div className={style.video_Tap}>
            <span>
              <FaCirclePlay size={50} />
            </span>
            <div>
              <p> WATCH INTRO </p>

              <p>VIDEO ABOUT US</p>
            </div>
          </div>
        </div>
      </div>

     <Exprience/>

      <Home_service />
      <At_timer_Home />
      <Additional_service_home />
      <End_home />
      <Read_containiare />
    </div>
  );
}

export default Home
