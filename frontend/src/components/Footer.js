import React from 'react';
import './Footer.css'; 
import { AiFillInstagram } from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2025 Starlet Seyahat. Tüm hakları saklıdır.</p>
        <p>İletişim: info@starletturizm.com.tr | Telefon: +90 530 552 82 29</p>
        <p>Adres: Küçükbakkalköy mah. Vedat Günyol cad. Defne sok. Flora Residence No.1 K:25 D:2503 Ataşehir, İstanbul, Türkiye</p>
        <div className="social-media">
          <p>Bizi takip edin:</p>
          <AiFillInstagram className="instagram-icon" />
          <a href="https://www.instagram.com/starletseyahatturizm" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;