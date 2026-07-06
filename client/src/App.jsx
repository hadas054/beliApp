import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-[#fffafa]">
      <Navbar />
      <main className="pt-36">
        <section className="h-[70vh] flex items-center justify-center">
          <h1 className="text-5xl text-[#B08A4E] font-serif">
            Beli Horovitz
          </h1>
        </section>
      </main>
    </div>
  );
}

export default App;