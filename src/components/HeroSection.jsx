import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section className="main">
      <div className="container-fluid">
        <div className="row">
          <div className="cols-lg-7">
            <h1>Where Every Sip<br /> Tells<br /> a Story.</h1>
            <p>
              "Each cup is more than a drink—it's <br />
              a story of flavor, aroma, and passion. <br />
              Discover the art of coffee brewing where<br /> 
              taste meets timeless elegance."
            </p>
            <Link to="/menu">
              <button className="btn1">Explore more</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection