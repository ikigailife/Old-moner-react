import React from 'react';
import Card from "../components/Card";
import cards from "../assets/card-product.json";
import Search from '../components/Search';
function Home ( {searchValue, setSearchValue, items, setId}) {
    const cardItems = items.map((obj) => <Card setId={setId} key={obj.id} {...obj}/>);

  return (
    <>
    <div className="title-search">
      <h1>Все товары</h1>
        <div className="search-block">
          <Search searchValue={searchValue} setSearchValue={setSearchValue} />
        </div>
    </div>
    <div className="content-wrapper">
    
        {cardItems}
    
    </div>
    </>
  )
}
export default Home;