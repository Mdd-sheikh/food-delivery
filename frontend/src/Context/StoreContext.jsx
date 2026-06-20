import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";
import axios from "axios";

export const Context = createContext(null);

const StoreContextProvider = (props) => {
  const [food_list, setfoodlist] = useState([])

  const url = "http://localhost:4000"
  const [cartItem, setCartItem] = useState({});
  const [token, setToken] = useState("")



  const fetchFoodlist = async () => {
    const response = await axios.get(url + "/api/food/list")
    setfoodlist(response.data.data)
  }


  const addTocart = (itemId) => {
    if (!cartItem[itemId]) {
      setCartItem((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  useEffect(() => {

    async function loadData() {
      await fetchFoodlist();
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"))
      }
    }
    loadData()


  }, [])
  const contextvalue = {
    food_list,
    cartItem,
    setCartItem,
    addTocart,
    removeFromCart,
    url,
    token,
    setToken

  };



  return (
    <Context.Provider value={contextvalue}>
      {props.children}
    </Context.Provider>
  );
};
export default StoreContextProvider;


