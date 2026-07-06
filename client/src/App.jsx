function App() {
  return (
    <div className="min-h-screen bg-[#fffafa] text-[#2b2b2b]">
      <header className="h-24 flex items-center justify-between px-12 border-b border-pink-100">
        <div className="text-2xl tracking-[0.3em] text-[#b76e79] font-semibold">
          BELI HOROVITZ
        </div>

        <nav className="hidden md:flex gap-10 text-sm tracking-widest">
          <a href="#">HOME</a>
          <a href="#">SHOP</a>
          <a href="#">COLLECTIONS</a>
          <a href="#">ABOUT</a>
          <a href="#">CONTACT</a>
        </nav>

        <div className="text-xl">♡ 🛍️</div>
      </header>

      <section className="min-h-[80vh] grid md:grid-cols-2 items-center px-12">
        <div>
          <p className="text-[#d85f82] tracking-[0.3em] text-sm mb-6">
            TIMELESS BEAUTY
          </p>

          <h1 className="text-6xl leading-tight font-serif mb-6">
            Luxury That <br />
            <span className="text-[#d85f82] italic">Tells Your Story</span>
          </h1>

          <p className="text-gray-600 text-lg mb-8 max-w-md">
            Exquisite jewelry crafted with passion for unforgettable moments.
          </p>

          <button className="bg-[#d85f82] text-white px-8 py-4 rounded-md tracking-widest text-sm hover:bg-[#b76e79] transition">
            DISCOVER COLLECTION →
          </button>
        </div>

        <div className="h-[520px] rounded-l-[120px] bg-gradient-to-br from-pink-100 via-white to-[#f7d9df] flex items-center justify-center shadow-xl">
          <div className="text-center">
            <div className="text-8xl mb-4">💍</div>
            <p className="tracking-widest text-[#b76e79]">VIDEO / HERO IMAGE AREA</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App