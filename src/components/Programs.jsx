import { BookOpen, Trophy, GraduationCap } from "lucide-react";

const heroImg =
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80";

function Programs() {
  return (
    <>
      <style>{`
        .programs {
          padding: 90px 7%;
          background:
            linear-gradient(rgba(47,49,146,0.94), rgba(47,49,146,0.94)),
            url("${heroImg}") center/cover;
          text-align: center;
        }

        .programs .section-title {
          color: white;
        }

        .programs .section-text {
          color: rgba(255,255,255,0.8);
          max-width: 700px;
          margin: 0 auto 40px;
        }

        .program-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 26px;
        }

        .card {
          background: white;
          padding: 34px 26px;
          border-radius: 28px;
          border-top: 7px solid #ffea00;
          box-shadow: 0 20px 50px rgba(0,0,0,0.18);
          transition: 0.3s;
        }

        .card:hover {
          transform: translateY(-8px);
        }

        .card svg {
          color: #2f3192;
          margin-bottom: 16px;
        }

        .card h3 {
          color: #2f3192;
          font-size: 22px;
          margin-bottom: 10px;
        }

        .card p {
          color: #667085;
          line-height: 1.7;
        }

        @media (max-width: 950px) {
          .program-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .programs {
            padding-left: 5%;
            padding-right: 5%;
          }

          .program-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="programs" id="programs">
        <h2 className="section-title">Our Learning Programs</h2>
        <p className="section-text">
          We focus on complete student development through academics,
          technology, values, and activities.
        </p>

        <div className="program-grid">
          <div className="card">
            <BookOpen size={42} />
            <h3>Academic Excellence</h3>
            <p>Strong curriculum with focused learning and teacher guidance.</p>
          </div>

          <div className="card">
            <GraduationCap size={42} />
            <h3>Character Building</h3>
            <p>Discipline, confidence, respect, and moral development.</p>
          </div>

          <div className="card">
            <Trophy size={42} />
            <h3>Activities & Sports</h3>
            <p>Balanced development through healthy activities and teamwork.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Programs;