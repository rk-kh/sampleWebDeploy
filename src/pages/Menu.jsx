import React, { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'

const Menu = () => {
  const [coffeeData, setCoffeeData] = useState([
    {
      id: 1,
      name: 'Espresso',
      description: 'Rich, bold espresso shot with perfect crema. Premium Italian coffee beans.',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=350&fit=crop&q=85',
      priceKey: 'espresso'
    },
    {
      id: 2,
      name: 'Cappuccino',
      description: 'Classic cappuccino with silky foam. Perfect balance of espresso and milk.',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=350&fit=crop&q=85',
      priceKey: 'cappuccino'
    },
    {
      id: 3,
      name: 'Latte',
      description: 'Smooth and creamy latte with beautiful latte art. Made with love.',
      image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&h=350&fit=crop&q=85',
      priceKey: 'latte'
    },
    {
      id: 4,
      name: 'Mocha',
      description: 'Chocolate-infused coffee delight. Rich and indulgent experience.',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=350&fit=crop&q=85',
      priceKey: 'mocha'
    },
    {
      id: 5,
      name: 'Americano',
      description: 'Strong and bold Americano coffee. For true coffee lovers.',
      image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&h=350&fit=crop&q=85',
      priceKey: 'americano'
    },
    {
      id: 6,
      name: 'Cold Brew',
      description: 'Smooth cold brew coffee, perfectly chilled. Refreshing and energizing.',
      image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=350&fit=crop&q=85',
      priceKey: 'coldBrew'
    }
  ])

  
  useEffect(() => {
    const fetchCoffeeData = async () => {
      try {
        const response = await fetch('https://api.sampleapis.com/coffee/hot')
        
        if (response.ok) {
          const data = await response.json()
          const priceKeys = ['espresso', 'cappuccino', 'latte', 'mocha', 'americano', 'coldBrew']
          
          const mappedData = data.slice(0, 6).map((coffee, index) => ({
            id: coffee.id || index + 1,
            name: coffee.title || `Coffee ${index + 1}`,
            description: coffee.description || 'Delicious coffee brewed to perfection.',
           
            image: coffeeData[index].image,
            priceKey: priceKeys[index % priceKeys.length]
          }))
          
          setCoffeeData(mappedData)
        }
      } catch (err) {
        console.log('Using default menu items')
      }
    }

    fetchCoffeeData()
  }, [])

  return (
    <section className="product" style={{ paddingTop: '50px' }}>
      <div className="container">
        <div className="row mt-5">
          <div className="col-lg-5 m-auto text-center">
            <h1>Our Coffee Menu</h1>
            <p style={{ color: 'red' }}>Explore our carefully crafted coffee selection</p>
          </div>
        </div>

       
        <div className="row mt-4">
          {coffeeData.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

       
        <div className="row mt-5">
          <div className="col-lg-8 m-auto text-center">
            <div className="alert alert-info" role="alert">
              <h5>✨ All prices include free delivery within city limits!</h5>
              <p className="mb-0">Images optimized with lazy loading for better performance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Menu