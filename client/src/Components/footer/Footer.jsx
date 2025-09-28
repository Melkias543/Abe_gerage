import React from 'react'
import style from './footer.module.css'
import { MdOutlineEmail } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import { IoCall } from "react-icons/io5";
function Footer() {
  return (
    <div className={style.footer}>
      <div className={style.First}>
        <div className={style.location}>
          <span>
            <IoLocation size={50} />
          </span>
          <div>
            <p>54B, Tailstoi Town 5238 MT,</p>
            <p> La city, IA 522364</p>
          </div>
        </div>
        <div className={style.email}>
          <span>
            <MdOutlineEmail size={50} />
          </span>
          <div>
            <p>Email us :</p>
            <p> contact@autorex.com</p>
          </div>
        </div>
        <div className={style.call}>
          <span>
            <IoCall size={50} />
          </span>
          <div>
            <p> Call us on :</p>
            <p>+ 1800 456 7890</p>
          </div>
        </div>
      </div>
      <div className={style.middle}>
        <div className={style.paragraph_tag}>
          <p>
            Capitalize on low hanging fruit to identify a ballpark value added
            activity to beta test. Override the digital divide additional
            clickthroughs.
          </p>
        </div>
        <div className={style.Usefull_Links}>
          <h1>Usefull Links</h1>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Appointment</li>
            <li>Testimonials</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className={style.Our_Services}>
          <h1>Our Services</h1>
          <ul>
            <li>Performance Upgrade</li>
            <li>Transmission Service</li>
            <li>Break Repair & Service</li>
            <li>Engine Service & Repair</li>
          </ul>
        </div>
        <div className={style.letter}>
          <h1>News letter</h1>
          <p>Get latest updates and offers.</p>
        </div>
      </div>
      <div>copywrite part</div>
    </div>
  );
}

export default Footer
