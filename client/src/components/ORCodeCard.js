import React from "react";

import QRCode from "react-qr-code";

const QRCodeCard = () => {

  return (

    <div
      style={{
        background:"white",
        padding:"30px",
        borderRadius:"20px",
        marginTop:"20px"
      }}
    >

      <h2>
        Meal QR Code
      </h2>

      <QRCode
        value="MessMateBooking123"
        size={200}
      />

    </div>
  );
};

export default QRCodeCard;