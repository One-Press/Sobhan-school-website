function Stats() {
  return (
    <>
      <style>{`
        .stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
          background: #ffea00;
          padding: 90px 7%;
        }

        .stat {
          background: white;
          padding: 30px 18px;
          border-radius: 26px;
          text-align: center;
          box-shadow: 0 15px 35px rgba(47,49,146,0.14);
        }

        .stat h2 {
          font-family: "Cinzel", serif;
          color: #2f3192;
          font-size: 42px;
        }

        .stat p {
          font-weight: 700;
          color: #171a63;
        }

        @media (max-width: 950px) {
          .stats {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .stats {
            grid-template-columns: 1fr;
            padding-left: 5%;
            padding-right: 5%;
          }
        }
      `}</style>

      <section className="stats">
        <div className="stat">
          <h2>1000+</h2>
          <p>Students</p>
        </div>

        <div className="stat">
          <h2>50+</h2>
          <p>Teachers</p>
        </div>

        <div className="stat">
          <h2>15+</h2>
          <p>Years</p>
        </div>

        <div className="stat">
          <h2>100%</h2>
          <p>Dedication</p>
        </div>
      </section>
    </>
  );
}

export default Stats;