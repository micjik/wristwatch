import React, { createContext, useEffect, useState } from "react";
import { productsData } from "../../data";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const [products, setproducts] = useState(productsData);
  const [filteredProducts, setFilteredProducts] = useState(productsData);
  const [heroVisible, setHeroVisible] = useState(true);

  //cart state
  const [cart, setCart] = useState([]);

  //item state
  const [itemAmount, setItemAmount] = useState(0);

  //total state
  const [total, setTotal] = useState(0);

  // function to add cart
  const addToCart = (product, id) => {
    //create new item item
    const newItem = { ...product, amount: 1 };
    
    //checking if an item already exist in the cart
    const cartItem = cart.find((item) => {
      return item.id === id;
    });
    //if the item is already in the cart
    if (cartItem) {
        //if it exist update only the quantity of the item
      const newcart = cart.map((item) => {
        if(item.id === id ) {
            return { ...item, amount: cartItem.amount + 1 };
        }
        return item
        
      });
      setCart(newcart);
    } else {
      setCart([...cart, newItem]);
    }
  };

  //function to remove cart
  const removeFromCart = (id) => {
    const newCart = cart.filter((item) => {
        return item.id !== id
    })
    setCart(newCart)
  }
  //function to clear from cart
  const clearFromCart = () => {
    setCart([]);
  }
  //function to calculate the total price in the cart
  useEffect(()=> {
    const total = cart.reduce((accumulator, currentItem) => {
          const priceInNumber = parseFloat(currentItem.price)
          if(isNaN(priceInNumber)) {
            return accumulator
          }
          return accumulator + priceInNumber * currentItem.amount
    },0)
    setTotal(total)
  },[cart])

  // updating the quantity in the cart
   useEffect(()=> {
       if(cart) {
        const amount = cart.reduce((accumulator, currentItem)=> {
            return accumulator + currentItem.amount
        },0)
        setItemAmount(amount)
       }
   },[cart])

   //function to increase the quantity of item in the cart
   const increaseQuantity =(id) => {
    const cartItem = cart.find((item)=> item.id === id)
    return addToCart(cartItem, id)
   }
   //function to decrease the quantity of item in the cart
   const decreaseQuantity = (id) => {
    const cartItem = cart.find((item) => { item.id === id})
    if(cartItem) {
        const newCart = cart.map((item)=> {
            if(item.id === id) {
                return {...item, amount: cartItem.amount - 1}
            }
            else {
                return item
            }
        })
        setCart(newCart)
    } else {
       (cartItem.amount < 1) {
        removeFromCart(id)
       }

    }
   }

  const searchProducts = (search) => {
    const query = search.trim().toLowerCase();
    if (query === "") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((product) => {
        return product.title.toLowerCase().includes(query);
      });
      setFilteredProducts(filtered);
    }
  };
  return (
    <ShopContext.Provider
      value={{
        products,
        searchProducts,
        filteredProducts,
        setproducts,
        heroVisible,
        setHeroVisible,
        addToCart, 
        removeFromCart, 
        clearFromCart,
        increaseQuantity,itemAmount
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
