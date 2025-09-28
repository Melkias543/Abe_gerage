import React from 'react'
import style from './ServiceManage.module.css'
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import {Link} from 'react-router-dom'
function ServiceManage() {
  return (
    <div className={style.serviceCOntainar}>
      <div className={style.top}>
        <div className={style.display_inline_block}>
          <h1>Service we provide </h1>
          <div className={style.red}> </div>
        </div>

        <p className={style.serviceCOntainarspecial}>
          Bring to the table win win survival strategies to ensure proactive
          domanition. At the end of the day going for ward, a new normal that
          has evolved from generation X is on the run way towards a streamlined
          cloud solution.
        </p>

        <div className={style.eachServiceContainar}>
          <div className={style.single_service}>
            <h3>Oil change</h3>
            <div className={style.Add_service_div_flex}>
              <p>
                Every 5000, kilometers or so, you need to change oil in your car
                to keep your engine in the best possible shapes.
              </p>
              <div>
                <Link>
                  {" "}
                  <span>
                    <FaEdit style={{color:'red'}}/>
                  </span>
                </Link>
                <Link>
                  {" "}
                  <span>
                    <MdDelete />
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <div className={style.single_service}>
            <h3>Spark PLug replacement </h3>

            <div className={style.Add_service_div_flex}>
              <p>
                Spark plugs ase a small part that an cause huge problems. their
                jobs is to ignite the fuel in your engine. helping it start.
              </p>
              <div>
                <Link>
                  {" "}
                  <span>
                    <FaEdit style={{color:'red'}}/>
                  </span>
                </Link>
                <Link>
                  {" "}
                  <span>
                    <MdDelete />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className={style.single_service}>
            <h3>Spark PLug replacement </h3>

            <div className={style.Add_service_div_flex}>
              <p>
                Spark plugs ase a small part that an cause huge problems. their
                jobs is to ignite the fuel in your engine. helping it start.
              </p>
              <div>
                <Link>
                  {" "}
                  <span>
                    <FaEdit style={{color:'red'}}/>
                  </span>
                </Link>
                <Link>
                  {" "}
                  <span>
                    <MdDelete />
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <div className={style.single_service}>
            <h3>Spark PLug replacement </h3>

            <div className={style.Add_service_div_flex}>
              <p>
                Spark plugs ase a small part that an cause huge problems. their
                jobs is to ignite the fuel in your engine. helping it start.
              </p>
              <div>
                <Link>
                  {" "}
                  <span>
                    <FaEdit style={{color:'red'}}/>
                  </span>
                </Link>
                <Link>
                  {" "}
                  <span>
                    <MdDelete />
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <div className={style.single_service}>
            <h3>Spark PLug replacement </h3>

            <div className={style.Add_service_div_flex}>
              <p>
                Spark plugs ase a small part that an cause huge problems. their
                jobs is to ignite the fuel in your engine. helping it start.
              </p>
              <div>
                <Link>
                  {" "}
                  <span>
                    <FaEdit style={{color:'red'}}/>
                  </span>
                </Link>
                <Link>
                  <span>
                    <MdDelete  />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className={style.Add_service}>
          <div className={style.Add_service_div}>
            <h3>Add new Service</h3>
            <div></div>
          </div>
          <input type="text" placeholder="Service Name" />
          <textarea name="" id="" placeholder="Service Description"></textarea>

          <button>ADD SERVICE</button>
        </div>
      </div>
    </div>
  );
}

export default ServiceManage
