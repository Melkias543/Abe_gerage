
import React from 'react'
import style from './top.module.css'
function Top() {
  return (
    <div className={style.header}>
      <div className={style.Enjoye}>
        <p>Enjoy Coffe During Fix Your car</p>
      </div>
      <div className={style.Days}>
        <p>Monday-Saturday 2:00-2:00</p>
        {/* <div className={style.user}> */}
          <p>user:Wellcome Admin</p>
        {/* </div> */}
      </div>
    </div>
  );
}

export default Top
