import React from 'react'

const Footer = () => {
  return (
    <section className="footer">
      <footer className="footer bg-danger">
        <div className="container">
          <div className="row mt-5">
            <div className="col-sm-6 col-md-4 mt-4 col-lg-3 text-center text-sm-start">
              <div className="information">
                <h6 className="footer-heading text-uppercase text-white fw-bold">Information</h6>
                <ul className="list-unstyled footer-link mt-4">
                  <li className="mb-1 text-white fw-semibold">Events</li>
                  <li className="mb-1 text-white fw-semibold">Our Team</li>
                  <li className="mb-1 text-white fw-semibold">Upcoming Sale</li>
                  <li className="text-white fw-semibold">New Launches</li>
                </ul>
              </div>
            </div>
            
            <div className="col-sm-6 col-md-4 mt-4 col-lg-3 text-center text-sm-start">
              <div className="resources">
                <h6 className="footer-heading text-uppercase text-white fw-bold">Query</h6>
                <ul className="list-unstyled footer-link mt-4">
                  <li className="mb-1 text-white fw-semibold">Coffee</li>
                  <li className="mb-1 text-white fw-semibold">Events</li>
                  <li className="mb-1 text-white fw-semibold">Online order</li>
                  <li className="text-white fw-semibold">Booking</li>
                </ul>
              </div>
            </div>
            
            <div className="col-sm-6 col-md-4 mt-4 col-lg-2 text-center text-sm-start">
              <div className="social">
                <h6 className="footer-heading text-uppercase text-white fw-bold">Social</h6>
                <ul className="list-inline my-4">
                  <li className="list-inline-item">
                    <span className="text-white btn-sm btn btn-primary mb-2">Facebook</span>
                  </li>
                  <li className="list-inline-item">
                    <span className="text-danger btn-sm btn btn-light mb-2">Instagram</span>
                  </li>
                  <li className="list-inline-item">
                    <span className="text-white btn-sm btn btn-primary mb-2">Twitter</span>
                  </li>
                  <li className="list-inline-item">
                    <span className="text-white btn-sm btn btn-success mb-2">WhatsApp</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="col-sm-6 col-md-6 mt-4 col-lg-4 text-center text-sm-start">
              <div className="contact">
                <h6 className="footer-heading text-uppercase text-white fw-bold">Contact Us</h6>
                <address className="mt-4 m-0 text-white mb-1 fw-semibold">
                  📍 Main Boulevard, Gulberg III, Lahore
                </address>
                <p className="text-white mb-1 fw-semibold">
                  📞 +92-300-1234567
                </p>
                <p className="text-white mb-1 fw-semibold">
                  ✉️ info@coffeebliss.com
                </p>
                <p className="text-white fw-semibold">
                  💬 coffeebliss
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center bg-dark text-white mt-4 p-1">
          <p className="mb-0 fw-bold">2024 © Coffee Bliss, All Rights Reserved</p>
        </div>
      </footer>
    </section>
  )
}

export default Footer