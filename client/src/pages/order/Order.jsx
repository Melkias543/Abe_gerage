import React from 'react'
import style from './order.module.css'
function Order() {
  return (
    <div className={style.Order_containire}>
      {" "}
      <div className={style.orders}>
        <div className={style.client}>
          <h1 className={style.client_h1}>Client name</h1>
          <button>In progress</button>
        </div>
        <p>
          You can truck the progress of your order using this page . We will
          constantly Update this page to let you to know how we are processing.
          As soon as we are done with the orders the status will turn to green.
          This means your car is ready for pickup{" "}
        </p>
        <div className={style.serverInfo}>
          <div className={style.customer_and_Car}>
            <h4>CUSTOMER</h4>
            <h2>Melkias Teshome</h2>
            <ul>
              <li>
                Email: <span>melkias@apo</span>
              </li>
              <li>
                Phone Numbers :<span>+251-919779032</span>
              </li>
              <li>
                {" "}
                Active Customer: <span>yes</span>
              </li>
            </ul>
          </div>
          <div className={style.customer_and_Car}>
            <h4>CAR IN SERVICE</h4>
            <h2>BMY X7(GOLD)</h2>
            <ul>
              <li>
                Vehicle Tag: <span>0101AA</span>
              </li>
              <li>
                Vehicle year: <span>2020</span>
              </li>
              <li>
                Vehicle Milage: <span>12000</span>
              </li>
            </ul>
          </div>
        </div>
        <div className={style.requested_service_containire}>
          <div className={style.requested_service}>
            <h3>BMW</h3>
            <h2>Requested Service</h2>
            <div>
              <section className={style.unique}>
                <h1>Tair repairs and Changes</h1>
                <button> In progress</button>
              </section>
              <p>
                Whithout good inflated tair,you loose speed, control and feul
                efficiency, hence the need to get them patched (for exapmle if
                you run on nails) or repalce if they are worn
              </p>
            </div>
            <div>
              <section className={style.unique}>
                <h1>Tair repairs and Changes</h1>
                <button> In progress</button>
              </section>
              <p>
                Whithout good inflated tair,you loose speed, control and feul
                efficiency, hence the need to get them patched (for exapmle if
                you run on nails) or repalce if they are worn
              </p>
            </div>{" "}
            <div>
              <section className={style.unique}>
                <h1>Break Work</h1>
                <button> In progress</button>
              </section>
              <p>
                We all know why break work is important, specially because one quarter of all Canadian car accidents are caused by failure to shop
              </p>
            </div>{" "}
            <div>
              <section className={style.unique}>
                <h1>Spark plugs replacement </h1>
                <button> In progress</button>
              </section>
              <p>
              Spark plugs are small that can cause huge problems. Their job is to ignite the fuel in your engine. helping it start.
              </p>
            </div>{" "}
            <div>
              <section className={style.unique}>
                <h1>Tair repairs and Changes</h1>
                <button> In progress</button>
              </section>
              <p>
                Whithout good inflated tair,you loose speed, control and feul
                efficiency, hence the need to get them patched (for exapmle if
                you run on nails) or repalce if they are worn
              </p>
            </div>{" "}
            <div>
              <section className={style.unique}>
                <h1>Tair repairs and Changes</h1>
                <button> In progress</button>
              </section>
              <p>
                Whithout good inflated tair,you loose speed, control and feul
                efficiency, hence the need to get them patched (for exapmle if
                you run on nails) or repalce if they are worn
              </p>
            </div>{" "}
            <div>
              <section className={style.unique}>
                <h1>Tair repairs and Changes</h1>
                <button> In progress</button>
              </section>
              <p>
                Whithout good inflated tair,you loose speed, control and feul
                efficiency, hence the need to get them patched (for exapmle if
                you run on nails) or repalce if they are worn
              </p>
            </div> <div>
              <section className={style.unique}>
                <h1>Additional Request</h1>
                <button > In progress</button>
              </section>
              <p>
               If you need any additional work we ready to help you!
              </p>
            </div>
           
          </div>
        </div>
      </div>
    </div>
  );
}

export default Order
