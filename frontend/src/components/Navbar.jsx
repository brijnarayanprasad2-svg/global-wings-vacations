import { useState } from "react";
import {
  Home,
  Car,
  Plane,
  TrainFront,
  BriefcaseBusiness,
  Hotel,
  Mountain,
  Mail,
  Menu,
  X,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navigation = [
  { name: "Home", icon: Home, href: "/", end: true },
  { name: "Destinations", icon: MapPin, href: "/destinations" },
  { name: "Vehicle Rentals", icon: Car, href: "/rentals" },
  { name: "Flights", icon: Plane, href: "/flights" },
  { name: "Trains", icon: TrainFront, href: "/trains" },
  { name: "Tour Packages", icon: BriefcaseBusiness, href: "/tour-packages" },
  { name: "Hotels", icon: Hotel, href: "/hotels" },
  { name: "Adventures", icon: Mountain, href: "/adventures" },
  { name: "Contact", icon: Mail, href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>
        <img
          src="/logo1.jpeg"
          alt="Global Wings Vacations"
          className="brand-logo-image"
        />

        <div className="brand-text">
          <strong>GLOBAL WINGS</strong>
          <small>V A C A T I O N S</small>
        </div>
      </NavLink>

      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.href}
              key={item.name}
              end={item.end}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={16} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <NavLink
        to="/tour-packages"
        className="nav-cta"
        onClick={() => setMenuOpen(false)}
      >
        Plan Your Trip <ArrowRight size={17} />
      </NavLink>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </header>
  );
}
