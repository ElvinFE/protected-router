import React from 'react'

function Tours() {
  return (
    <section className="py-20 bg-gray-50 px-4">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Ən Populyar Tours</h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">Dünyanın ən gözəl yerlərini kəşf edin.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
      <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
        <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop" alt="Paris Turu" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"/>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Paris Turu</h3>
        </div>
      </div>
      <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
        <img src="https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400&h=250&fit=crop" alt="Roma Turu" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"/>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Roma Turu</h3>
        </div>
      </div>
      <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
        <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop" alt="London Turu" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"/>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">London Turu</h3>
        </div>
      </div>
    </div>
    <div className="text-center">
      <a href="/tours" className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors duration-300">Daha Çox Gör</a>
    </div>
  </div>
</section>
  )
}

export default Tours