import React from 'react'
import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import Categories from '../components/Categories'
import ProductCard from '../components/ProductCard'
import DeliverySection from '../components/DeliverySection'

const Home = () => {
  // Popular products data
  const popularProducts = [
    {
      id: 1,
      name: 'Espresso',
      description: 'Rich, bold espresso shot with perfect crema. Premium Italian coffee beans.',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&h=400&fit=crop',
      priceKey: 'espresso'
    },
    {
      id: 2,
      name: 'Cappuccino',
      description: 'Classic cappuccino with silky foam. Perfect balance of espresso and milk.',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&h=400&fit=crop',
      priceKey: 'cappuccino'
    },
    {
      id: 3,
      name: 'Latte',
      description: 'Smooth and creamy latte with beautiful latte art. Made with love.',
      image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=500&h=400&fit=crop',
      priceKey: 'latte'
    }
  ]

  // Dessert data
  const desserts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=400&fit=crop',
      name: 'Tiramisu'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500&h=400&fit=crop',
      name: 'Cheesecake'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&h=400&fit=crop',
      name: 'Chocolate Brownie'
    }
  ]

  // Event categories
  const events = [
    {
      id: 1,
      title: 'Coffee Workshops',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Private Events',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Coffee Tasting',
      image: 'https://images.unsplash.com/photo-1595574444306-e235cef5ea37?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
  ]

  return (
    <>
      <HeroSection />
      <Categories />

     
      <section className="product">
        <div className="container">
          <div className="row mt-5">
            <div className="col-lg-5 m-auto text-center">
              <h1>What's our Popular</h1>
              <p style={{ color: 'red' }}>Delicious coffee made with care and passion</p>
            </div>
          </div>
          <div className="row">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Desserts Section */}
          <div className="row mt-5">
            <div className="col-lg-5 m-auto text-center">
              <h1>Desserts</h1>
              <p style={{ color: 'red' }}>An unforgettable finale to your coffee experience.</p>
            </div>
          </div>

          <div className="row mt-5">
            {desserts.map((dessert) => (
              <div key={dessert.id} className="col-lg-4 col-md-6">
                <div className="card">
                  <div className="card-body">
                    <img 
                      src={dessert.image} 
                      className="img-fluid" 
                      alt={dessert.name}
                      height="100%" 
                      width="100%"
                    />
                  </div>
                </div>
              </div>
            ))}

            <div className="row mt-2">
              <div className="col-lg-5 m-auto text-center">
                <Link to="/menu">
                  <button className="btn3">View more</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DeliverySection />

      {/* Events Section */}
      <section className="Birthday">
        <div className="container">
          <div className="row mt-5">
            <div className="col-lg-5 m-auto text-center">
              <h1>Events & Workshops</h1>
            </div>
          </div>
          <div className="row">
            {events.map((event) => (
              <div key={event.id} className="col-lg-4">
                <div className="card mb-4">
                  <img 
                    className="card-img-top img-fluid" 
                    src={event.image}
                    alt={event.title}
                    width="100%"
                    height="100%"
                  />
                  <div className="card-img-overlay">
                    <h4 className="card-title text-center" style={{ color: 'white' }}>
                      {event.title}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="row mt-3">
            <div className="col-lg-5 m-auto text-center">
              <button className="btn4">Book now</button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home