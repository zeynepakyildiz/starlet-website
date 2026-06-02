import React from "react";
import "./AboutUs.css";
import { FaEnvelope } from "react-icons/fa";
import earth from '../images/earth.png'

const teamMembers = [
  { name: "Mehmet Mürteza", role: "CEO / Founder", email: "mehmet.murteza@starletturizm.com" },
  { name: "Yaren Mürteza Parim", role: "Vize Danışmanı", email: "yaren.murteza@starletturizm.com.tr" },
  { name: "Zeynep Melisa Bilge", role: "Vize Danışmanı", email: "info@starletturizm.com" },
  { name: "XX", role: "Vize Danışmanı", email: "info@starletturizm.com" },
  { name: "Yağız Mürteza", role: "Saha Operasyon Elemanı", email: "info@starletturizm.com" }
];

const AboutUs = () => {
  return (
    <div className="hakkımızda-page">
        <h1 id="starlet">Starlet Seyahat</h1>
        <div className="info">
            <p id="info-p">
                2008 yılından itibaren bilgi başarı ve deneyimin birleşmesiyle oluşan Starlet Seyahat siz değerli müşterilerimizin seyahatlerinde en önemli çözüm ortağıdır. 
                Siz değerli iş ortağımıza turizm dünyasının turistik – ticari – çalışma amaçlı vize işlemlerini uzman ekibimizle hizmet vermekten mutluluk duyarız. 
            </p>
            <p id="info-p">
                Firmamız Türkiye‘nin en iyi vize hizmetini sunan lider kuruluş olmayı hedeflemiştir. 
                Amacımız müşteri beklentilerini aşmak ,en kaliteli vize hizmetini en kısa sürede tarafınıza vakit kaybı olmadan sunmaktır. 
            </p>
            <p id="info-p">Bizi tanımaya ayırdığınız vakit için teşekkür ederiz. Uzman ekip ve kadromuzla sizleri kaliteli, güvenilir hizmete davet ediyoruz.</p>
            <p id="info-p">Sizlerle çalışmak dileğiyle...</p>
        </div>
        <img src={earth} className="earth-img"/>
        <div className="team">
            <h2 className="team-title">Ekibimiz</h2>
            <hr className="section-divider"/>
            <div className="team-members">
                {teamMembers.map((member, index) => (
                <div key={index} className="team-card">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                    <a href={`mailto:${member.email}`} className="team-email">
                        <FaEnvelope />
                    </a>
                </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default AboutUs;
