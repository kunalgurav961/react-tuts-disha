import React, { useEffect, useState } from 'react'
import products from './products.js'
import ProductCard from './components/ProductCard.jsx'

const App = () => {
  const [filteredProducts, setFilteredProducts] = useState([])
  useEffect(() => {
    setFilteredProducts(products.filter((prod) => {
      return prod.price >= 100;
    }))
  }, [])
  console.log(filteredProducts)
  return (
    <div>
      {
        filteredProducts.map((prod, idx) => {
          return <ProductCard key={idx} product={prod} />
        })
      }
    </div>
  )
}

export default App