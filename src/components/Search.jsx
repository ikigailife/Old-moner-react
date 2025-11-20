import React from 'react';

function Search ({searchValue, setSearchValue}) {
  return (
    <>
        <img src="/img/search-icon.png" alt="Search" />
        <input 
        value={searchValue}
        onChange={(event) => setSearchValue (event.target.value)}
        placeholder="Поиск ..."
        />
    </>
  )
}
export default Search;