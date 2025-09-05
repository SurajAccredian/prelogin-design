import Styles from "./Card.module.css";
import React, { useState } from "react";
import { useSpring, animated } from "react-spring";


function Card({ imagen,name,companyimg,program}) {
  const [show, setShown] = useState(false);

  const props3 = useSpring({
    transform: show ? "scale(1.03)" : "scale(1)",
    boxShadow: show
      ? "0 20px 25px rgb(0 0 0 / 25%)"
      : "0 2px 10px rgb(0 0 0 / 8%)",
     
  });
  return (
    <animated.div
      className={Styles.card}
      style={props3}
      onMouseEnter={() => setShown(true)}
      onMouseLeave={() => setShown(false)}
    >
     <center><img src={imagen} alt="" /></center> 
      <p>{name}</p>
      <center><img src={companyimg} alt=""  className={Styles.compntimg}/></center> 
      <h6>{program}</h6>
    </animated.div>
  );
}

export default Card;
