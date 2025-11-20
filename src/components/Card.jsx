function Card ( {setId, id, imageUrl, title, price}) {
  return (
    <div className="card">
      <div className="card-favorite">
        <img src="/img/heart-unliked.svg" alt="unliked" />
      </div>
      <img width={140} height={118} src={imageUrl} alt="product"/>
      <p>{title}</p>
      <div className="card-bottom">
        <div className="price">
          <span>Цена :</span>
          <b>{price} руб.</b>
        </div>
        <button onClick={() => setId(id)}> {/* это id из obj*/}
          <img width={11} height={11} src="/img/plus.svg" alt="Plus"/>
        </button>
      </div>
    </div>
  )
}
export default Card;