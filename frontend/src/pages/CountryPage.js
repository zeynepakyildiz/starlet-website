import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import './CountryPage.css';
import { GoArrowLeft } from "react-icons/go";

const CountryPage = () => {
  const { countryName} = useParams();
  const [hasTouristVisa, setHasTouristVisa] = useState(null);
  const [hasTicariVisa, setHasTicariVisa] = useState(null);
  const [hasOtherVisa, setHasOtherVisa] = useState(null);

  const countryMap = {
    "cin": "Çin",
    "norvec": "Norveç",
    "isvec": "İsveç",
    "estoniya": "Estonya",
    "cek-cumhuriyeti": "Çek Cumhuriyeti",
    "belcika": "Belçika",
    "israil": "İsrail",
    "italya": "İtalya",
    "fildisi": "Fildişi Sahili",
    "ingiltere": "İngiltere",
    "ispanya": "İspanya",
    "isvicre": "İsviçre",
    "izlanda": "İzlanda",
  };

  const formattedName = countryName && typeof countryName === "string"
  ? (countryMap[countryName] ||
     countryName.charAt(0).toUpperCase() + countryName.slice(1))
  : "Ülke Seçilmedi";
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const loadData = async () => {
      try {
          // Dinamik olarak JSON dosyasını yükle
          const fileName = `${countryName}-data.json`;
          const module = await import(`../json-files/${fileName}`);
          const data = module.default; // JSON içeriği

          if (data.countries && data.countries[countryName]) {
            const countryData = data.countries[countryName];

            setNotes(countryData.notes || []);

            if(countryName === "polonya") {
              setHasOtherVisa(!!countryData["calisma-vizesi"]);
              setHasTouristVisa(!!countryData.turistik);
              const currentPath = window.location.pathname;
              
              const hasVisaType = currentPath.includes("turistik") || 
                                  currentPath.includes("ticari") ||
                                  currentPath.includes("calisma-vizesi");
              
              if (hasVisaType) {
                return;
              }

              if (countryData.turistik) {
                navigate(`/country/${countryName}/turistik`, { replace: true });
              } else if (countryData.ticari) {
                navigate(`/country/${countryName}/calisma-vizesi`, { replace: true });
              }

              return;

            } else {
              setHasTouristVisa(!!countryData.turistik);
              setHasTicariVisa(!!countryData.ticari);
              // Varsayılan rota sadece JSON yüklendikten sonra belirleniyor
              const currentPath = window.location.pathname;
              const hasVisaType = currentPath.includes('turistik') || currentPath.includes('ticari');

              if (!hasVisaType) {
                if (countryData.turistik) {
                  navigate(`/country/${countryName}/turistik`, { replace: true });
                } else if (countryData.ticari) {
                  navigate(`/country/${countryName}/ticari`, { replace: true });
                }
              }
            }
          }
      } catch (error) {
          console.error(`JSON dosyasını yükleme hatası: ${countryName}-data.json`, error);
          setNotes([]);
      }
    };
    
    loadData();
  }, [countryName]);
  
  const handleVisaTypeChange = (visaType) => {
    navigate(`/country/${countryName}/${visaType}`);
  };

  const handleCategoryChange = (visaType, category) => {
    navigate(`/country/${countryName}/${visaType}/${category}`);
  };

  const handleBack = () => {
    navigate("/services");
  };

  const commonCategories = [
    { id: "sigortali-calisanlar", name: "Sigortalı Çalışanlar" },
    { id: "firma-sahipleri", name: "Firma Sahipleri ve Ortakları" },
    { id: "kamu-gorevlileri", name: "Kamu Görevlileri" },
    { id: "masraf-firma-sahibi", name: "Masrafları Karşılayan Firma Sahibi veya Firma Ortağı İse" },
  ];
  
  const touristCategories = [
    ...commonCategories,
    { id: "ogrenci", name: "Öğrenci" },
    { id: "emekli", name: "Emekli" },
    { id: "masraf-sigortali", name: "Masrafları Karşılayan Sigortalı İse" },
  ];

  const tradingCategories = [...commonCategories];

  const rareCategories =  [
    { id: "genel", name: "Genel"}
  ]

  const AngolaCategories = [
    {id: "genel", name: "Genel"},
    {id: "masraflar-baskasi-tarafindan-karsilanacak", name: "Masraflar Başkası Tarafından Karşılanacak İse"}
  ]

  useEffect(() => {
    if (location.state?.fromDetail) {
      const section = document.getElementById("visa-type-section");
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const currentVisaType =
    window.location.pathname.includes("turistik")
      ? "turistik"
      : window.location.pathname.includes("ticari")
      ? "ticari"
      : window.location.pathname.includes("calisma-vizesi")
      ? "calisma-vizesi"
      : null;

  return (
    <div className="country-page">
      <header className="country-header">
        <button className="back-button" onClick={handleBack}><GoArrowLeft /></button>
        <h1>{formattedName} Vizesi</h1>
      </header>
      <hr className="section-divider" />
      {notes.length > 0 && (
        <section className="notes-section">
          <h3>Notlar</h3>
            <ul>
              {notes.map((note, index) => (
                <li key={index}>{note}</li>
              ))}
            </ul>
        </section>
      )}
      <section id="visa-type-section" className={`visa-type-selection ${(hasTouristVisa && hasTicariVisa) ? '' : 'single-type'}`}>
        {hasTouristVisa && (
          <>
            <h2 
              className={`visa-title ${window.location.pathname.includes('turistik') ? 'active' : ''}`} 
              onClick={() => handleVisaTypeChange('turistik')}
            >
              Turistik Vize
            </h2>
          </>
        )}
        {hasTicariVisa && (
          <>
            <div className="spacer"></div>
            <h2 
              className={`visa-title ${window.location.pathname.includes('ticari') ? 'active' : ''}`} 
              onClick={() => handleVisaTypeChange('ticari')}
            >
              Ticari Vize
            </h2>
          </>
        )}
        {hasOtherVisa && (
          <>
            <div className="spacer"></div>
            <h2 
              className={`visa-title ${window.location.pathname.includes('calisma-vizesi') ? 'active' : ''}`} 
              onClick={() => handleVisaTypeChange('calisma-vizesi')}
            >
              Çalışma Vizesi
            </h2>
          </>
        )}
      </section>
      {((hasTouristVisa) ||
        (hasTicariVisa)) && (
        <section className="category-selection">
          {/* ANGOLA ÖZEL DURUMU */}
          {countryName === "angola" ? (
            (AngolaCategories || []).map((cat) => (
              <div
                key={cat.id}
                className={`category-item ${
                  window.location.pathname.includes(cat.id) ? "active" : ""
                }`}
                onClick={() => handleCategoryChange(currentVisaType, cat.id)}
              >
                {cat.name}
              </div>
            ))
          ) : (
            /* NORMAL ÜLKELER İÇİN ESKİ MANTIK */
            (currentVisaType === "turistik"
              ? touristCategories
              : currentVisaType === "ticari"
              ? tradingCategories
              : currentVisaType === "calisma-vizesi"
              ? rareCategories
              : []
            ).map((cat) => (
              <div
                key={cat.id}
                className={`category-item ${
                  window.location.pathname.includes(cat.id) ? "active" : ""
                }`}
                onClick={() => handleCategoryChange(currentVisaType, cat.id)}
              >
                {cat.name}
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
};

export default CountryPage;