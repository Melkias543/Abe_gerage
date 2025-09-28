import React from 'react'
import style from './about.module.css'
import tair from '../../assets/images/tair.png'
import Exprience from '../home/Exprience';

function About() {
  return (
    <>
      <div className={style.about}>
        <div className={style.aboutUs}>
          <h1>We are highly skilled mechanics for your car repair</h1>
          <p>
            Bring to the table win-win survival strategies to ensure proactive
            domination. At the end of the day, going forward, a new normal that
            has evolved from generation X is on the runway heading towards a
            streamlined cloud solution. User generated content in real-time will
            have multiple touchpoints for offshoring. Capitalize on low hanging
            fruit to identify a ballpark value added activity to beta test.
            Override the digital divide with additional clickthroughs from
            DevOps. Nanotechnology immersion along the information highway will
            close the loop on focusing.
          </p>
        </div>
        <div className={style.aboutImg}>
          <img src={tair} alt="" />
        </div>
      </div>

      <Exprience/>
    </>
  );
}

export default About
