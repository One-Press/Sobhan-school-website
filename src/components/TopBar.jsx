function TopBar() {
  return (
    <>
      <style>{`
        .topbar {
          background: #ffea00;
          color: #171a63;
          padding: 10px 0;
          font-weight: 700;
          overflow: hidden;
          white-space: nowrap;
          position: relative;
        }

        .marquee {
          display: inline-block;
          padding-left: 100%;
          animation: scrollText 18s linear infinite;
          font-size: 15px;
        }

        @keyframes scrollText {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        @media(max-width:600px){
          .marquee{
            font-size:13px;
          }
        }
      `}</style>

      <div className="topbar">
        <div className="marquee">
          🎓 Admissions Open 2026 | Limited Seats Available | Enroll Now at
          Subhan Elementary School | Contact Us Today 📚
        </div>
      </div>
    </>
  );
}

export default TopBar;