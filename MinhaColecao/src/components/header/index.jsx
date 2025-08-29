import React from "react";
import style from "./style.module.css";
// import { Link } from "react-router-dom";

function Header() {
  return (
    <div className={style.header}>
      <div className={style["radio-inputs"]}>
        <label className={style["radio"]}>
          {/* <Link> */}
            <input type="radio" name="radio" />
            <span className={style["name"]}>Home</span>
          {/* </Link> */}
        </label>
        {/* <Link> */}
          <label className={style["radio"]}>
            <input type="radio" name="radio" />
            <span className={style["name"]}>Comics</span>
          </label>
        {/* </Link> */}
        {/* <Link> */}
          <label className={style["radio"]}>
            <input type="radio" name="radio" />
            <span className={style["name"]}>Mangas</span>
          </label>
        {/* </Link> */}
        {/* <Link> */}
          <label className={style["radio"]}>
            <input type="radio" name="radio" />
            <span className={style["name"]}>Figures</span>
          </label>
        {/* </Link> */}
        {/* <Link> */}
          <label className={style["radio"]}>
            <input type="radio" name="radio" />
            <span className={style["name"]}>Books</span>
          </label>
        {/* </Link> */}
      </div>
    </div>
  );
}

export default Header;
