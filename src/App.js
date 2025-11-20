import React from 'react';
import Drawer from "./components/Drawer";
import Header from "./components/Header";
import Home from "./pages/Home";

function App() {
  const [ overlay, setOverlay ] = React.useState(false)
  const [ id, setId ] = React.useState();

  const [searchValue, setSearchValue] = React.useState('');
  const [items, setItems] = React.useState([]);

    React.useEffect(() => {
      const search = searchValue ? `&search=${searchValue}` : "";
        fetch(
            `https://67db04671fd9e43fe47346a5.mockapi.io/card?order=${search}`,
        )
            .then((Response) => Response.json())
            .then((arr) => {
                setItems(arr);
            });
        window.scroll(0,0);

    },[searchValue]);

  return (
    <div className="wrapper">
      {overlay === true ? <Drawer setOverlay={setOverlay} id={id} items={items}/> : ""}
      <Header setOverlay={setOverlay}/>
      <div className="content">
        <Home searchValue={searchValue} setSearchValue={setSearchValue} items={items} setId={setId}/>
      </div>
    </div>
  );
}

export default App;
