function BasketCard ( {imageUrl, title, price}) {
  return (
    <div className="cartItem">
      <img width={70} height={70} src={imageUrl} alt="item" />
      <div className="text">
        <p>{title}</p>
        <b>{price}</b>
      </div>
      <img className="btn-remove" src="/img/btn-remove.svg" alt="remove" />
    </div>
  )
}
export default BasketCard;