import React from 'react'
import style from './home.module.css'
import img1 from "../../assets/images/left_one.jpg";
import img2 from "../../assets/images/right_one.jpg";
function Exprience() {
  return (
    <div>
      <div className={style.exprience}>
        <div className={style.images}>
          <div className={style.image_container}>
            <div>
              <img src={img1} alt="" />
            </div>

            <div>
              <img src={img2} alt="" />
            </div>
          </div>
          <div>
            <div className={style.exp_years}>
              <h1>17</h1> <p>YEARS</p>
              <p>EXPRIENCE</p>
            </div>
          </div>
        </div>

        <div className={style.desc_exprience}>
          <h3>Welcome to Our workshop</h3>
          <br />
          <h1> We have 17 years experience</h1>
          <br />
          <p>
            Bring to the table win-win survival strategies to ensure proactive
            domination. At the end of the day, going forward, a new normal that
            has evolved from generation X is on the runway heading towards a
            streamlined cloud solution. User generated content in real-time will
            have multiple touchpoints for offshoring.
          </p>
          <br />
          <p>
            Capitalize on low hanging fruit to identify a ballpark value added
            activity to beta test. Override the digital divide with additional
            clickthroughs from DevOps. Nanotechnology immersion along the
            information highway will close the loop on focusing.
          </p>
          <br />
          <button>ABOUT US   </button>
        </div>
      </div>
    </div>
  );
}

export default Exprience
