const aboutImg =
  "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80";

function About() {
  return (
    <>
      <style>{`
        .about {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 60px;
          align-items: center;
          background: white;
          padding: 90px 7%;
        }

        .section-title {
          font-family: "Cinzel", serif;
          font-size: clamp(32px, 4vw, 46px);
          color: #2f3192;
          margin-bottom: 16px;
        }

        .section-text {
          color: #667085;
          line-height: 1.9;
          font-size: 16px;
        }

        .about img {
          width: 100%;
          height: 430px;
          object-fit: cover;
          border-radius: 28px;
          border-bottom: 8px solid #ffea00;
          box-shadow: 0 25px 60px rgba(47,49,146,0.15);
        }

        @media (max-width: 950px) {
          .about {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 600px) {
          .about {
            padding-left: 5%;
            padding-right: 5%;
          }

          .about img {
            height: 280px;
            border-radius: 20px;
          }
        }
      `}</style>

      <section className="about" id="about">
        <div>
          <img src={aboutImg} alt="School classroom" />
        </div>

        <div>
          <h2 className="section-title">About Our School</h2>
          <p className="section-text">
            Subhan Elementary School is committed to academic excellence,
            character building, and confidence development. Our goal is to
            prepare students for a successful future through quality teaching,
            discipline, and modern learning methods.
          </p>
        </div>
      </section>
    </>
  );
}

export default About;