import React from 'react'

const OurValues = () => {
    const values = [
      { icon: 'heart', title: 'Customer First', description: 'Your satisfaction is our top priority in everything we do' },
      { icon: 'shield-check', title: 'Quality Assured', description: 'We carefully select products that meet our high standards' },
      { icon: 'leaf', title: 'Sustainability', description: 'Committed to eco-friendly practices and responsible sourcing' },
      { icon: 'zap', title: 'Innovation', description: 'Constantly evolving to bring you the latest trends and technology' }
    ];
  return (
    <section className="px-4 py-16" data-name="our-values" data-file="components/OurValues.js">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">Our Values</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full">
                  <div className={`icon-${value.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="mb-2 text-xl font-semibold">{value.title}</h3>
                <p className="text-[var(--text-light)]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default OurValues