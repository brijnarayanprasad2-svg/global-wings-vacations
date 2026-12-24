
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Destinations from "./components/Destinations";
import Footer from "./components/Footer";
import About from "./pages/About";
import Rentals from "./pages/Rentals";
import Flights from "./pages/Flights";
import Trains from "./pages/Trains";
import TourPackages from "./pages/TourPackages";
import Hotels from "./pages/Hotels";
import Adventures from "./pages/Adventures";
import Contact from "./pages/Contact";
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Destinations />
    </>
  );
}

function AppLayout() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/rentals" element={<Rentals />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/trains" element={<Trains />} />
        <Route path="/tour-packages" element={<TourPackages />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/adventures" element={<Adventures />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>

      {!isAdminPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
