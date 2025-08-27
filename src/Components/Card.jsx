import React from "react";
import { Link } from "react-router-dom";

function Card({ products }) {
  console.log(products); //array

  return (
    <div>
      <div className="row">
        {products.map((item) => (
          <div className="col">
           <Link to={`/viewProduct/${item.id}`} className="text-decoration-none text-dark">
            <div className="border text-center m-3  shadow pb-4">
              <img src={item.thumbnail} alt="" />
              <h3 className="text-center ">{item.title}</h3>   
            </div>
           </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
