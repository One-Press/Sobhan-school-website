const heroImg =
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80";

function Hero() {
  return (
    <>
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap");

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: "Poppins", sans-serif;
          background: #f8f9ff;
          color: #1d2433;
          overflow-x: hidden;
        }

        .hero {
          min-height: calc(100vh - 74px);
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          align-items: center;
          gap: 60px;
          padding: 80px 7%;
          background:
            radial-gradient(circle at top left, rgba(255,234,0,0.25), transparent 35%),
            linear-gradient(135deg, #ffffff 0%, #eef1ff 100%);
        }

        .badge {
          display: inline-block;
          background: #fff8a8;
          color: #2f3192;
          padding: 9px 18px;
          border-radius: 999px;
          font-weight: 700;
          font-size: 14px;
          margin-bottom: 20px;
        }

        .hero h1 {
          font-family: "Cinzel", serif;
          font-size: clamp(38px, 5vw, 66px);
          line-height: 1.08;
          color: #2f3192;
          margin-bottom: 22px;
        }

        .hero p {
          max-width: 600px;
          color: #667085;
          font-size: 17px;
          line-height: 1.8;
          margin-bottom: 32px;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .btn-primary,
        .btn-outline {
          padding: 14px 28px;
          border-radius: 999px;
          font-weight: 800;
          cursor: pointer;
          transition: 0.3s;
          font-size: 15px;
        }

        .btn-primary {
          background: #ffea00;
          color: #171a63;
          border: 2px solid #ffea00;
        }

        .btn-outline {
          background: transparent;
          color: #2f3192;
          border: 2px solid #2f3192;
        }

        .btn-primary:hover,
        .btn-outline:hover {
          transform: translateY(-3px);
        }

        .hero-image {
          position: relative;
        }

        .hero-image::before {
          content: "";
          position: absolute;
          inset: -16px;
          border: 5px solid #ffea00;
          border-radius: 34px;
        }

        .hero-image img {
          position: relative;
          width: 100%;
          height: 520px;
          object-fit: cover;
          border-radius: 28px;
          box-shadow: 0 25px 60px rgba(47,49,146,0.2);
        }

        @media (max-width: 950px) {
          .hero {
            grid-template-columns: 1fr;
            gap: 40px;
            padding-top: 60px;
          }

          .hero-image img {
            height: 380px;
          }
        }

        @media (max-width: 600px) {
          .hero {
            padding-left: 5%;
            padding-right: 5%;
          }

          .hero h1 {
            font-size: 35px;
          }

          .hero p {
            font-size: 15px;
          }

          .hero-image::before {
            display: none;
          }

          .hero-image img {
            height: 280px;
            border-radius: 20px;
          }

          .btn-primary,
          .btn-outline {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>

      <header className="hero" id="home">
        <div>
          <span className="badge">Quality Education • Discipline • Growth</span>
          <h1>Building Bright Futures Through Quality Education</h1>
          <p>
            Subhan Elementary School provides a modern, caring, and disciplined
            learning environment where students grow with confidence, knowledge,
            and strong moral values.
          </p>

          <div className="hero-actions">
            <button
  className="btn-primary"
  onClick={() =>
    window.open(
      "https://wa.me/923000000000?text=Hi%20Subhan%20Elementary%20School,%20I%20want%20admission%20details.",
      "_blank"
    )
  }
>
  Apply Now
</button>
           <button
  className="btn-outline"
  onClick={() =>
    document.getElementById("about").scrollIntoView({
      behavior: "smooth",
    })
  }
>
  Explore School
</button>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImg} alt="Subhan Elementary School students" />
        </div>
      </header>
    </>
  );
}

export default Hero;