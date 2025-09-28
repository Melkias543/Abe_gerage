import React from 'react'
import style from './service.module.css'
import { MdOutlineEmail } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import { IoCall } from "react-icons/io5";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Read_containiare from '../home/Read_containiare';

function Contacts() {
   const addisAbaba = [9.03, 38.74];
  return (
    <>
      <div className={style.sevice}>
        <div className={style.map}>
          <MapContainer
            center={addisAbaba}
            zoom={6}
            style={{ height: "400px", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={addisAbaba}>
              <Popup>Addis Abeba, Ethiopia</Popup>
            </Marker>
          </MapContainer>
        </div>
        <div className={style.ourAddress}>
          <h2>Our Address</h2>
          <p>
            Completely synergize resource Professionally cultivate one-to-one
            customer service.
          </p>
          <div className={style.contacts}>
            <div>
              <p>
                <IoLocation color="rgb(238 13 9)" size={30} />{" "}
                <span>Address:</span>
              </p>
              <p>Addis Ababa,Ethipia</p>
            </div>
            <div>
              <p>
                <MdOutlineEmail color="rgb(238 13 9)" size={30} />{" "}
                <span>Email:</span>
              </p>
              <p>abegarage@net.et</p>
            </div>
            <div>
              <p>
                <IoCall color="rgb(238 13 9)" size={30} /> <span>Call us:</span>
              </p>
              <p>+251-11-555-987</p>
            </div>
          </div>
        </div>
      </div>


      <Read_containiare/>
    </>
  );
}

export default Contacts;
