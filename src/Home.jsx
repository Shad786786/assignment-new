

export default function HeroBannerWithNavbar() {


  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-400 to-white flex flex-col w-full">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 bg-gray-400 text-white w-full">
        <div className="text-2xl font-bold">NGO</div>
        <div className="hidden md:flex space-x-6">
          <a href="#about" className="hover:text-yellow-300">About Us</a>
          <a href="#impact" className="hover:text-yellow-300">Impact</a>
          <a href="#contact" className="hover:text-yellow-300">Contact</a>
        </div>
        <button className="md:hidden">Menu</button>
      </nav>

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-pink-500 via-red-300 to-purple-600 text-white p-8 md:p-12 text-center rounded shadow-md mb-10 w-full max-w-8xl lg:h-80 flex flex-col justify-center items-center">
        <h1 className="text-3xl md:text-5xl font-bold mt-10 mb-4">
         NGO Dashboard
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Turning Your Efforts into Impactful Contributions.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-8 rounded-lg shadow-md hover:shadow-lg active:shadow-sm active:scale-95 transition duration-300"
        >
          Login
        </button>
      </section>
      <section className="bg-[url('https://source.unsplash.com/1600x900/?charity,helping')] bg-cover bg-center h-screen flex items-center justify-center">
      <div className="-mt-30 bg-gray-600 bg-opacity-50 p-8 rounded-lg text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Join Us to Make a Difference</h1>
        <p className="mb-8">Be a part of our mission to help the underprivileged and create lasting change.</p>
        <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300">
          Donate Now
        </button>
      </div>
    </section>
    </main>
  );
}
