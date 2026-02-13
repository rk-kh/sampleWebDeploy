import React, { createContext, useContext, useState } from 'react'

// Create Context for managing coffee prices
const PriceContext = createContext()

// Custom hook to use the Price Context
export const usePriceContext = () => {
  const context = useContext(PriceContext)
  if (!context) {
    throw new Error('usePriceContext must be used within PriceProvider')
  }
  return context
}

// Provider Component
export const PriceProvider = ({ children }) => {
  // State to manage product prices
  const [prices] = useState({
    espresso: 299,
    cappuccino: 399,
    latte: 449,
    mocha: 499,
    americano: 349,
    coldBrew: 429,
    tiramisu: 599,
    cheesecake: 549,
    brownie: 399
  })

  // Function to get price by product name
  const getPrice = (productName) => {
    return prices[productName] || 0
  }

  // Function to format price
  const formatPrice = (price) => {
    return `Rs.${price}`
  }

  return (
    <PriceContext.Provider value={{ prices, getPrice, formatPrice }}>
      {children}
    </PriceContext.Provider>
  )
}