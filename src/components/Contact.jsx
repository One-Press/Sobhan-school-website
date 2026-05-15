import { Phone, Mail, MapPin } from "lucide-react";

function Contact() {
  return (
    <>
      <style>{`
        .contact {
          background: white;
          text-align: center;
          padding: 90px 7%;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-top: 40px;
        }

        .contact-box {
          background: #f8f9ff;
          padding: 30px;
          border-radius: 24px;
          border: 1px solid rgba(47,49,146,0.1);
        }

        .contact-box svg {
          color: #2f3192;
          margin-bottom: 12px;
        }

        @media (max-width: 950px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .contact {
            padding-left: 5%;
            padding-right: 5%;
          }

          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="contact" id="contact">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-text">
          Get in touch with Subhan Elementary School for admissions and details.
        </p>

        <div className="contact-grid">
          <div className="contact-box">
            <Phone size={34} />
            <h3>Phone</h3>
            <p>+92 XXX XXXXXXX</p>
          </div>

          <div className="contact-box">
            <Mail size={34} />
            <h3>Email</h3>
            <p>info@subhanschool.com</p>
          </div>

          <div className="contact-box">
            <MapPin size={34} />
            <h3>Location</h3>
            <p>Pakistan</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;