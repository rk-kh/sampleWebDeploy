import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <section 
      className="contact-section" 
      style={{ 
        backgroundImage: 'url(https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&h=1080&fit=crop&q=90)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}
    >
      <div className="container">
        <div className="row mt-5">
          <div className="col-lg-6 m-auto text-center">
            <h1 style={{ color: 'white', textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>Contact Us</h1>
            <p style={{ color: 'white', fontSize: '18px', textShadow: '1px 1px 4px rgba(0,0,0,0.8)' }}>We'd love to hear from you!</p>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-lg-6 m-auto">
            <div className="card p-4" style={{ background: 'rgba(255, 255, 255, 0.98)', borderRadius: '15px', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92-300-1234567"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Tell us what you're looking for..."
                  ></textarea>
                </div>

                <div className="text-center mt-4">
                  <button type="submit" className="btn4" style={{ width: '50%' }}>
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card text-center p-4" style={{ background: 'rgba(255, 255, 255, 0.98)', borderRadius: '15px', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
              <h5>📍 Visit Us</h5>
              <p>Main Boulevard, Gulberg III<br />Lahore, Pakistan</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card text-center p-4" style={{ background: 'rgba(255, 255, 255, 0.98)', borderRadius: '15px', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
              <h5>📞 Call Us</h5>
              <p>+92-300-1234567<br />Available 24/7</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card text-center p-4" style={{ background: 'rgba(255, 255, 255, 0.98)', borderRadius: '15px', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
              <h5>✉️ Email Us</h5>
              <p>info@coffeebliss.com<br />Response within 24 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact