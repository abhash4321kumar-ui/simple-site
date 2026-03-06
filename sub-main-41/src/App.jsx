import Bottommain from "./components/bottommain";
import Processsection from "./components/Processsection";
import Topmain from "./components/Topmain";
import Wcsection from "./components/Wcsection";
import Whosection from "./components/Whosection";

const App = () => {
  return (

    <div className="site-root">

      {/* ── SECTION 1: HERO ── */}

      <Topmain />

      {/* ── SECTION 2: WHO WE ARE ── */}
      <Whosection />

      {/* ── SECTION 3: HOW WE SIMPLIFY ── */}
      <Processsection />

      {/* ── SECTION 4: WHY CHOOSE ── */}
      <Wcsection />

      {/* ── FOOTER ── */}
      <Bottommain />

    </div>

  )
}

export default App