import "./App.css";
import ProductsPage from "./pages/ProductPage";
import ProductForm from "./components/tanstack/products/ProductForm";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="p-4">
        <nav className="mb-4 space-x-4">
          <Link
            to="/"
            className="px-4 py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
          >
            Products List
          </Link>
          <Link
            to="/add"
            className="px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
          >
            Add Product +
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/add" element={<ProductForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
