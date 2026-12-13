import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Products from "./pages/Products";
import Insights from "./pages/Insights";
import Contact from "./pages/Contact";

function Placeholder({ title, description }) {
  return (
    <section className="min-h-[65vh] flex items-center justify-center px-5 bg-slate-50">
      <div className="text-center max-w-xl">
        <p className="text-blue-600 font-bold text-xs tracking-[3px] uppercase mb-4">
          Kingware Technologies
        </p>
        <h1 className="text-4xl md:text-5xl font-bold font-display text-slate-950 mb-5">
          {title}
        </h1>
        <p className="text-slate-600 leading-7">{description}</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <WhatsAppButton />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/services" element={<Services />} />

        <Route path="/products" element={<Products />} />

        <Route path="/insights" element={<Insights />} />

        <Route path="/contact" element={<Contact />} />

        <Route
          path="*"
          element={
            <Placeholder
              title="Page Not Found"
              description="The page you are looking for doesn't exist."
            />
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
