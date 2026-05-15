import { useState } from "react";
import { Menu, X } from "lucide-react";
import schoolLogo from "../assets/Subhan-School-Logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <style>{`
        .navbar {
          width: 100%;
          position: sticky;
          top: 0;
          z-index: 999;
          background: rgba(47, 49, 146, 0.96);
          backdrop-filter: blur(12px);
          color: white;
          padding: 14px 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 10px 30px rgba(0,0,0,0.18);
        }

        .brand-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo {
          width: 65px;
          height: 65px;
          object-fit: contain;
          border-radius: 50%;
          background: white;
          padding: 4px;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-family: "Cinzel", serif;
          font-size: 22px;
          font-weight: 800;
          color: #ffea00;
          line-height: 1.2;
        }

        .brand-subtitle {
          font-size: 12px;
          color: rgba(255,255,255,0.8);
          letter-spacing: 1px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
          list-style: none;
        }

        .nav-links a {
          color: white;
          text-decoration: none;
          font-weight: 500;
          font-size: 15px;
          transition: 0.3s;
        }

        .nav-links a:hover {
          color: #ffea00;
        }

        .menu-btn {
          display: none;
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
        }

        @media (max-width: 950px) {
          .menu-btn {
            display: block;
          }

          .nav-links {
            position: absolute;
            top: 90px;
            left: 0;
            width: 100%;
            background: #2f3192;
            flex-direction: column;
            padding: 25px;
            display: none;
          }

          .nav-links.active {
            display: flex;
          }

          .brand-title {
            font-size: 18px;
          }

          .logo {
            width: 55px;
            height: 55px;
          }
        }

        @media (max-width: 600px) {
          .navbar {
            padding: 12px 5%;
          }

          .brand-subtitle {
            display: none;
          }

          .brand-title {
            font-size: 15px;
          }

          .logo {
            width: 45px;
            height: 45px;
          }
        }
      `}</style>

      <nav className="navbar">
        <div className="brand-container">
          <img
            src={schoolLogo}
            alt="Subhan School Logo"
            className="logo"
          />

          <div className="brand-text">
            <span className="brand-title">
              Subhan Elementary School
            </span>
            <span className="brand-subtitle">
              Learn • Grow • Lead
            </span>
          </div>
        </div>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        <ul className={`nav-links ${open ? "active" : ""}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#programs">Programs</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;