import React, { useState } from 'react';
import './Services.css';
import { Link } from 'react-router-dom';
import { BiSearchAlt2 } from "react-icons/bi";

const Services = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const countries = [
    { name: "Afganistan", code: "af", path: "/afganistan" },
    { name: "Almanya", code: "de", path: "/almanya" },
    { name: "Amerika", code: "us", path: "/amerika" },
    { name: "Angola", code: "ao", path: "/angola" },
    { name: "Avustralya", code: "au", path: "/avustralya" },
    { name: "Avusturya", code: "at", path: "/avusturya" },
    { name: "Belçika", code: "be", path: "/belcika" },
    { name: "Bulgaristan", code: "bg", path: "/bulgaristan" },
    { name: "Çek Cumhuriyeti", code: "cz", path: "/cek-cumhuriyeti" },
    { name: "Cezayir", code: "dz", path: "/cezayir" },
    { name: "Çin", code: "cn", path: "/cin" },
    { name: "Danimarka", code: "dk", path: "/danimarka" },
    { name: "Dubai", code: "ae", path: "/dubai" },
    { name: "Estonya", code: "ee", path: "/estonya" },
    { name: "Etiyopya", code: "et", path: "/etiyopya" },
    { name: "Fildişi", code: "ci", path: "/fildisi" },
    { name: "Finlandiya", code: "fi", path: "/finlandiya" },
    { name: "Fransa", code: "fr", path: "/fransa" },
    { name: "Hindistan", code: "in", path: "/hindistan" },
    { name: "Hirvatistan", code: "hr", path: "/hirvatistan" },
    { name: "Hollanda", code: "nl", path: "/hollanda" },
    { name: "İngiltere", code: "gb", path: "/ingiltere" },
    { name: "İspanya", code: "es", path: "/ispanya" },
    { name: "İsrail", code: "il", path: "/israil" },
    { name: "İsveç", code: "se", path: "/isvec" },
    { name: "İsviçre", code: "ch", path: "/isvicre" },
    { name: "İtalya", code: "it", path: "/italya" },
    { name: "İzlanda", code: "is", path: "/izlanda" },
    { name: "Kanada", code: "ca", path: "/kanada" },
    { name: "Letonya", code: "lv", path: "/letonya" },
    { name: "Malta", code: "mt", path: "/malta" },
    { name: "Norveç", code: "no", path: "/norvec" },
    { name: "Polonya", code: "pl", path: "/polonya" },
    { name: "Portekiz", code: "pt", path: "/portekiz" },
    { name: "Romanya", code: "ro", path: "/romanya" },
    { name: "Rusya", code: "ru", path: "/rusya" },
    { name: "Suudi Arabistan", code: "sa", path: "/suudi-arabistan" },
    { name: "Umman", code: "om", path: "/umman" },
    { name: "Yunanistan", code: "gr", path: "/yunanistan" },
  ];

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().startsWith(searchTerm.toLowerCase())
  );

  return (
    <div className="services">
      <div className='title'>
        <h1>Vize Hizmeti Verilen Ülkeler</h1>
      </div>
      <div className="search-box">
        <input
          type="text"
          placeholder="Ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit"><BiSearchAlt2 /></button>
      </div>
      <div className="countries-card">
        {filteredCountries.map((country, index) => (
          <Link to={country.path} key={index}>
            <div className='country-card'>
              <span id="flag-icon" className={`fi fi-${country.code}`}></span>
              <p>{country.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Services;
