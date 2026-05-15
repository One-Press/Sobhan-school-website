function WhatsAppButton() {
  return (
    <>
      <style>{`
        .whatsapp-btn {
          position: fixed;
          bottom: 25px;
          right: 25px;
          width: 65px;
          height: 65px;
          border-radius: 50%;
          background: #25D366;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.25);
          z-index: 9999;
          animation: pulse 1.8s infinite;
        }

        .whatsapp-btn img {
          width: 35px;
          height: 35px;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
          100% {
            transform: scale(1);
          }
        }

        @media(max-width:600px){
          .whatsapp-btn{
            width:55px;
            height:55px;
            right:15px;
            bottom:20px;
          }

          .whatsapp-btn img{
            width:28px;
            height:28px;
          }
        }
      `}</style>

      <a
        href="https://wa.me/923000000000"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-btn"
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
          alt="whatsapp"
        />
      </a>
    </>
  );
}

export default WhatsAppButton;