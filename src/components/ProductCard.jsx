import React, { useState } from 'react'
import { usePriceContext } from '../context/PriceContext'

const ProductCard = ({ product }) => {
  const [ordered, setOrdered] = useState(false)
  const { getPrice, formatPrice } = usePriceContext()

  const handleOrder = () => {
    setOrdered(true)
    setTimeout(() => {
      alert(`${product.name} ordered successfully!`)
      setOrdered(false)
    }, 500)
  }

  const price = getPrice(product.priceKey)

  return (
    <div className="col-lg-4 mb-4">
      <div className="card">
        <div className="card-body">
          <img 
            src={product.image} 
            className="img-fluid" 
            alt={product.name}
            loading="lazy"
            style={{ 
              height: '350px', 
              width: '100%', 
              objectFit: 'cover',
              borderRadius: '10px'
            }}
          />
        </div>
      </div>
      <h5>{product.name}</h5>
      <p style={{ paddingLeft: '20px' }}>{product.description}</p>
      <p style={{ paddingLeft: '20px', color: 'red' }}>
        <b>{formatPrice(price)}</b>
      </p>
      <button 
        className="btn2" 
        onClick={handleOrder}
        disabled={ordered}
      >
        {ordered ? 'Ordering...' : 'Order now'}
      </button>
    </div>
  )
}

export default ProductCard