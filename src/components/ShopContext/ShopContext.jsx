import React, {createContext, useState} from "react";
import { productsData } from "../../data";

export const ShopContext = createContext();


const ShopContextProvider = ({ children })=> {
    const[products, setproducts] = useState(productsData)
    const[filteredProducts, setFilteredProducts] = useState(productsData)
    const [heroVisible, setHeroVisible] = useState(true)

    const searchProducts = (search) => {
        const query = search.trim().toLowerCase()
        if(query === '') {
            setFilteredProducts(products)
        }
        else {
            const filtered = products.filter((product)=> {
               return product.title.toLowerCase().includes(query)
            })
            setFilteredProducts(filtered)
        }
    }
    return(
       <ShopContext.Provider value={{products, searchProducts, filteredProducts, setproducts,heroVisible, setHeroVisible}}>
        {children}
       </ShopContext.Provider>
    )
}

export default ShopContextProvider