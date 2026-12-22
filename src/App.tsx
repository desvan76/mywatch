import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Watchlist from "./components/pages/watchlist.tsx";
import ShowDetail from "./components/pages/showdetail.tsx";

function App() {
  return (
    <BrowserRouter>
      <nav className="flex items-center gap-4 border-b border-border px-6 py-3">
        <Link to="/" className="text-sm font-medium hover:underline">
          My Watch
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Watchlist />} />
        {/* TODO: the detail page still needs the shared entry store to show
            real data, but the route is registered so links already work. */}
        <Route path="/entry/:id" element={<ShowDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
