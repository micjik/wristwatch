import React, {createContext, useState} from "react";
import { productsData } from "../../data";

export const ShopContext = createContext();


const ShopContextProvider = ({ children })=> {
    const[products, setproducts] = useState(productsData)
    const[filteredProducts, setFilteredproducts] = useState(productsData)

    const searchProducts = (search) => {
        const query = search.trim().toLowerCase()
        if(query === '') {
            setFilteredproducts(products)
        }
        else {
            const filtered = products.filter((product)=> {
               return product.title.toLowerCase().includes(query)
            })
            setFilteredproducts(filtered)
        }
    }
    return(
       <ShopContext.Provider value={{products, searchProducts, filteredProducts, setproducts}}>
        {children}
       </ShopContext.Provider>
    )
}

export default ShopContextProvider