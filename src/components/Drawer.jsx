import React from "react";

import BasketCard from "./BasketCard";

function Drawer ({ id, items, setOverlay }) {


  return (
    <div className="overlay">
    <div className="drawer">
      <h3>
        Корзина <img className="btn-remove" src="/img/btn-remove.svg" alt="remove" onClick={() => setOverlay(false)}/>
      </h3>
      <div className="items">
        {
          items.map((obj) =>
            <BasketCard key={obj.id} {...obj}
            
          />)
        }
      </div>
      <div className="total">
        <li>
          <span>Итого:</span>
          <div></div>
          <b>21 498 руб.</b>
        </li>
        <li>
          <span>Налог 5%:</span>
          <div></div>
          <b>1 074 руб.</b>
        </li>
        <button className="btn-gradient">Оформить заказ <img src="/img/btn-arrow.svg" alt="arrow"/></button>
      </div>
    </div>
    </div>

  )
}
export default Drawer;