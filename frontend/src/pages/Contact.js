import React, { useState, useEffect } from 'react';
import './Contact.css';

const Contact = () => {

  useEffect(() => {
    // Google Maps script ekle
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&callback=initMap`;
    script.async = true;
    document.body.appendChild(script);

    // initMap callback tanımla
    window.initMap = function () {
      const center = { lat: 40.98078280119232, lng: 29.103168980549846 };
      const map = new window.google.maps.Map(document.getElementById("map"), {
        zoom: 17,
        center: center,
      });
      new window.google.maps.Marker({
        position: center,
        map: map,
        title: "Starlet Turizm",
      });
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5001/send-mail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, telephone, message }),
    });

    const data = await res.json();
    if (data.success) {
      setResponse("Mesajınız başarıyla gönderildi!");
      setName("");
      setEmail("");
      setTelephone("");
      setMessage("");
    } else {
      setResponse("Mail gönderilemedi.");
    }
  } catch (error) {
    console.error(error);
    setResponse("Bir hata oluştu.");
  }
};


  return (
    <div className="contact-container">
      <h2>Bize Ulaşın</h2>
      <p><strong>Adres:</strong> Küçükbakkalköy mah. Vedat Günyol cad. Defne sok. Flora Residence No.1 K:25 D:2503 Ataşehir, İstanbul, Türkiye</p>
      <p><strong>Telefon:</strong> +90 530 552 82 29</p>
      <p><strong>Email:</strong> info@starletturizm.com</p>
      <div className="contact-form">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Adınız"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="Telefon"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            required
            pattern="^(\+90|0)?5\d{9}$"
            title="Lütfen 05xxxxxxxxx veya +90 5xxxxxxxxx formatında girin"
          />
          <textarea
            placeholder="Mesajınız"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
          <button type="submit">Gönder</button>
        </form>
        {response && <p className="success-message">{response}</p>}
      </div>
      <div className="map-placeholder" id="map"/>
    </div>
  );
};

export default Contact;