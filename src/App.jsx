import './App.css'
import heroImg from "./assets/novri.png";

function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans">

      <nav className="flex justify-between items-center px-10 py-6 border-b border-zinc-800">
        <h1 className="font-bold text-2xl">
          LN<span className="text-amber-400">.</span>
        </h1>

        <ul className="flex gap-8 text-zinc-400">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Projects</a>
          </li>
        </ul>
      </nav>
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">

        <div className="w-52 h-52 overflow-hidden border-4 border-amber-400 shadow-[0_0_25px_rgba(251,191,36,0.5)] rounded-[55%_45%_60%_40%/40%_60%_40%_60%]">
          <img
            src={heroImg}
            alt="Foto Luthfi Novriansyah"
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="text-5xl font-bold mt-10">
          Luthfi Novriandi
        </h1>

        <div className="mt-4 bg-zinc-900 border border-zinc-700 rounded-full px-5 py-2">
          <span className="text-zinc-300">
            Student &
          </span>
          <span className="text-amber-400 font-semibold">
            {" "}Frontend Developer
          </span>
        </div>

        <p className="max-w-2xl text-zinc-400 mt-8 leading-relaxed">
          Halo, saya Luthfi Novriansyah. Saya merupakan orang paling tampan di dunia .
        </p>

        <div className="flex gap-4 mt-10">
          <button className="bg-amber-400 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Contact Me
          </button>

          <button className="bg-zinc-800 px-6 py-3 rounded-lg hover:bg-zinc-700 transition">
            My Projects
          </button>
        </div>
      </section>
      <footer className="border-t border-zinc-800 py-6 px-10 flex justify-between text-sm text-zinc-500">
        <p>© 2026 Luthfi Novriansyah</p>

        <div className="flex gap-5">
          <a href="#">GitHub</a>
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
        </div>
      </footer>
      

    </div>
  );
}

export default App;