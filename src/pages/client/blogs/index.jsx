import React from 'react'

function Blogs() {
  return (
      <section className="py-20 px-4">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Son Bloglar</h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">Səyahət macəralarımız haqqında oxuyun.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
      <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
        <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop" alt="Səyahət Məsləhətləri" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"/>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Səyahət Məsləhətləri</h3>
        </div>
      </div>
      <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
        <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop" alt="Yeni Destinasiyalar" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"/>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Yeni Destinasiyalar</h3>
        </div>
      </div>
      <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
        <img src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=250&fit=crop" alt="Tur Macərası" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"/>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Tur Macərası</h3>
        </div>
      </div>
    </div>
    <div className="text-center">
      <a href="/blogs" className="inline-block bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors duration-300">Daha Çox Oxu</a>
    </div>
  </div>
</section>
  )
}

export default Blogs