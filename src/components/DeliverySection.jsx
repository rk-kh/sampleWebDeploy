import React from 'react'

const DeliverySection = () => {
  const handleCall = () => {
    alert('Calling: +92-300-1234567')
  }

  return (
    <section className="dilevery">
      <div className="container-fluid bg-light">
        <div className="row">
          <div className="dilevery">
            <div className="col-lg-5 m-auto text-center">
              <h1>Free Home Delivery</h1>
              <p>
                Our customer's satisfaction is our first priority. By considering 
                their convenience and comfort, we established our free home delivery 
                services. We are fulfilling their demands by providing them hot, fresh, 
                and delicious coffee exactly at their residence.
              </p>
              <button className="btn4" onClick={handleCall}>Call now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DeliverySection