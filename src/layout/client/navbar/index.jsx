
function Navbar() {
  return (
    <nav className="bg-white shadow-lg border-b fixed w-full z-20 top-0 left-0">
  <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
    <a href="/" className="flex items-center space-x-3">
      <span className="text-2xl font-bold text-gray-900">TravelTours</span>
    </a>
    <button data-collapse-toggle="navbar-menu" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500" aria-controls="navbar-menu" aria-expanded="false">
      <span className="sr-only">Open main menu</span>
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
    <div className="hidden w-full md:block md:w-auto" id="navbar-menu">
      <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-white">
        <li><a href="/" className="block py-2 px-3 text-blue-600 bg-blue-50 md:bg-transparent md:text-blue-700 md:p-0 rounded">Home</a></li>
        <li>
          <a href="/tours" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-600 md:p-0">Tours</a>
        </li>
        <li>
          <a href="/blogs" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-600 md:p-0">Blogs</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
  )
}

export default Navbar