function Header ({setOverlay}) {
  return (
    <>
    <header>
      <div className="header-left">
        <img width={40} height={40} src="/img/logo.png" alt="logo"/>
        <div className="text">
          <h3>LEGACY THE REFINED MAN</h3>
          <p>Наследие, которое носят с гордостью</p>
        </div>
      </div>
      <div className="header-right">
        <li onClick={() => setOverlay(true)}>
          <img width={18} height={18} src="/img/basket.svg" alt="basket"/>
          <p>1205 руб.</p>
        </li>
        <img width={20} height={20} src="/img/heart.svg" alt="heart"/>
        <img width={20} height={20} src="/img/user.svg" alt="user"/>
      </div> 
    </header> 
    <hr></hr>
    </>
    
  )
}
export default Header;