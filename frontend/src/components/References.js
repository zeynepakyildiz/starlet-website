import React from 'react';
import "./References.css";
import r1 from "../images/1.svg";
import r2 from "../images/2.svg";
import r3 from "../images/3.svg";
import r4 from "../images/4.svg";
import r5 from "../images/5.svg";
import r6 from "../images/6.svg";
import r7 from "../images/7.svg";
import r8 from "../images/8.svg";
import r9 from "../images/9.svg";
import r10 from "../images/10.svg";

const References = () => {
  return (
    <section className="references">
        <h2 className="references-title">Kurumsal Referanslarımız</h2>
        <hr className="section-divider"/>
        <div className="references-logos">
            <img src={r1}  />
            <img src={r2} />
            <img src={r3} />
            <img src={r4} />
            <img src={r5} />
            <img src={r6} />
            <img src={r7} />
            <img src={r8} />
            <img src={r9} />
            <img src={r10} />      
        </div>
    </section>
  );
};

export default References;