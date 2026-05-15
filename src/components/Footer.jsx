function Footer() {
  return (
    <>
      <style>{`
        .footer {
          background: #171a63;
          color: white;
          padding: 70px 7% 25px;
          border-top: 6px solid #ffea00;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          margin-bottom: 40px;
        }

        .footer-title {
          font-family: "Cinzel", serif;
          color: #ffea00;
          font-size: 24px;
          margin-bottom: 18px;
        }

        .footer h3 {
          color: #ffea00;
          margin-bottom: 20px;
          font-size: 20px;
        }

        .footer p,
        .footer a,
        .contact-item {
          color: rgba(255,255,255,0.82);
          line-height: 1.8;
          font-size: 14px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
        }

        .footer-links li {
          margin-bottom: 12px;
        }

        .footer-links a {
          text-decoration: none;
        }

        .footer-links a:hover {
          color: #ffea00;
        }

        .contact-item {
          margin-bottom: 12px;
        }

        .social-icons {
          display: flex;
          gap: 12px;
          margin-top: 20px;
        }

        .social-icons a {
          width: 42px;
          height: 42px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          font-weight: 800;
          transition: 0.3s;
        }

        .social-icons a:hover {
          background: #ffea00;
          color: #171a63;
        }

        .admission-box {
          background: rgba(255,255,255,0.08);
          padding: 20px;
          border-radius: 20px;
        }

        .admission-btn {
          margin-top: 15px;
          background: #ffea00;
          color: #171a63;
          border: none;
          padding: 12px 22px;
          border-radius: 30px;
          font-weight: bold;
          cursor: pointer;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 20px;
          text-align: center;
          color: rgba(255,255,255,0.7);
          font-size: 14px;
        }

        @media(max-width:950px){
          .footer-grid{
            grid-template-columns: repeat(2,1fr);
          }
        }

        @media(max-width:600px){
          .footer{
            padding: 50px 5% 20px;
          }

          .footer-grid{
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h2 className="footer-title">Subhan Elementary School</h2>
            <p>
              We provide quality education, discipline, leadership development,
              and modern learning opportunities for future generations.
            </p>

            <div className="social-icons">
              <a href="#home">f</a>
              <a href="#home">ig</a>
              <a href="#home">yt</a>
            </div>
          </div>

          <div>
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#contact">Admissions</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3>Contact Info</h3>
            <div className="contact-item">Phone: +92 XXX XXXXXXX</div>
            <div className="contact-item">Email: info@subhanschool.com</div>
            <div className="contact-item">Location: Pakistan</div>
          </div>

          <div>
            <h3>Admissions Open</h3>
            <div className="admission-box">
              <p>
                Admissions for 2026 are now open. Limited seats available.
                Secure your child’s future today.
              </p>
              <button
  className="admission-btn"
  onClick={() =>
    window.open(
      "https://wa.me/923000000000?text=Hi%20Subhan%20Elementary%20School,%20I%20want%20admission%20details.",
      "_blank"
    )
  }
>
  Apply Now
</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Subhan Elementary School | Developed by One Press Solutions
        </div>
      </footer>
    </>
  );
}

export default Footer;