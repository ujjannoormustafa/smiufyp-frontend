import React from 'react';


const Card = ({ title, value }) => {
  return (
    <div className="card" style={{height:"2.5rem",color:"black",fontWeight:"bolder"}}>
      <h3 style={{height:"5px"}}>{title}</h3>
      <p>{value}</p>
    </div>
  );
};

export default Card;
