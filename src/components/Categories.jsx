import React from 'react'

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Hot Coffee',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Iced Coffee',
      image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=300&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Specialty',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300&h=300&fit=crop'
    }
  ]

  return (
    <section className="new">
      <div className="container">
        <div className="row" style={{ justifyContent: 'center' }}>
          <div className="col-lg-7">
            <div className="row">
              {categories.map((category) => (
                <div key={category.id} className="col-lg-4 col-4">
                  <img 
                    src={category.image} 
                    className="img-fluid" 
                    alt={category.name}
                    height="150px"
                    width="150px"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Categories