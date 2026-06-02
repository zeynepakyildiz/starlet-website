import React, { useEffect, useState } from "react";
import { useParams, useNavigate} from "react-router-dom";
import './CategoryDetailPage.css';
import { GoArrowLeft } from "react-icons/go";
import { Link } from "react-router-dom";

const CategoryDetailPage = () => {
    const { countryName, visaType, category } = useParams();
    const countryMap = {
        "cin": "Çin",
        "norvec": "Norveç",
        "isvec": "İsveç",
        "estoniya": "Estonya",
        "cek-cumhuriyeti": "Çek Cumhuriyeti",
        "belcika": "Belçika",
        "israil": "İsrail",
        "italya": "İtalya",
        "ingiltere": "İngiltere",
        "fildisi": "Fildişi Sahili",
        "ispanya": "İspanya",
        "isvicre": "İsviçre",
        "izlanda": "İzlanda",
    };

    const formattedName = countryName && typeof countryName === "string"
    ? (countryMap[countryName] ||
        countryName.charAt(0).toUpperCase() + countryName.slice(1))
    : "Ülke Seçilmedi";
    const navigate = useNavigate();

    // JSON verisini saklamak için state
    const [categoryData, setCategoryData] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                // Dinamik olarak JSON dosyasını yükle
                const fileName = `${countryName}-data.json`;
                const module = await import(`../json-files/${fileName}`);
                const data = module.default; // JSON içeriği

                // Veriyi ve notları ayır
                if (data.countries && data.countries[countryName]) {
                    const countryData = data.countries[countryName];

                    // Vize tipine ve kategoriye göre veriyi al
                    const visaData = countryData[visaType];
                    // Eğer turistik kategoride sadece "genel" varsa, onu tüm alt kategoriler için geçerli say
                    if ( (visaType === "turistik" || visaType === "ticari") && visaData.categories && Object.keys(visaData.categories).length === 1 && visaData.categories.genel) 
                    {
                        const genelData = visaData.categories.genel;
                        visaData.categories = {
                            "sigortali-calisanlar": genelData,
                            "firma-sahipleri": genelData,
                            "kamu-gorevlileri": genelData,
                            "masraf-firma-sahibi": genelData,
                            "ogrenci": genelData,
                            "emekli": genelData,
                            "masraf-sigortali": genelData,
                        };
                    }

                    if (visaData && visaData.categories && visaData.categories[category]) {
                        setCategoryData(visaData.categories[category]);
                    } else {
                        setCategoryData([]);
                    }
                }
            } catch (error) {
                console.error(`JSON dosyasını yükleme hatası: ${countryName}-data.json`, error);
                setCategoryData([]);
            }
        };

        loadData();
    }, [countryName, visaType, category]);

    const handleBack = () => {
        navigate(`/country/${countryName}/${visaType}`, { state: { fromDetail: true } });
    };

    const categoryContent = {
        "sigortali-calisanlar": {
            turistik: `${formattedName} için Turistik Vize başvurusu yapan sigortalı çalışanlar için gerekli belgeler:`,
            ticari: `${formattedName} için Ticari Vize başvurusu yapan sigortalı çalışanlar için gerekli belgeler:`,
        },
        "firma-sahipleri": {
            turistik: `${formattedName} için Turistik Vize başvurusu yapan firma sahipleri ve ortakları için gerekli belgeler:`,
            ticari: `${formattedName} için Ticari Vize başvurusu yapan firma sahipleri ve ortakları için gerekli belgeler:`,
        },
        "kamu-gorevlileri": {
            turistik: `${formattedName} için Turistik Vize başvurusu yapan kamu görevlileri için gerekli belgeler:`,
            ticari: `${formattedName} için Ticari Vize başvurusu yapan kamu görevlileri için gerekli belgeler:`,
        },
        "masraf-firma-sahibi": {
            turistik: `${formattedName} için Turistik Vize başvurusu yapan ve masrafları firma sahibi veya firma ortağı tarafından karşılananlar için gerekli belgeler:`,
            ticari: `${formattedName} için Ticari Vize başvurusu yapan ve masrafları firma sahibi veya firma ortağı tarafından karşılananlar için gerekli belgeler:`,
        },
        "ogrenci": {
            turistik: `${formattedName} için Turistik Vize başvurusu yapan öğrenciler için gerekli belgeler:`,
        },
        "emekli": {
            turistik: `${formattedName} için Turistik Vize başvurusu yapan emekliler için gerekli belgeler:`,
        },
        "masraf-sigortali": {
            turistik: `${formattedName} için Turistik Vize başvurusu yapan ve masrafları sigortalı bir çalışan tarafından karşılananlar için gerekli belgeler:`,
        },
        "genel": {
            "calisma-vizesi": `${formattedName} için Çalışma Vizesi başvurusu yapanlar için gerekli belgeler:`,
            turistik: `${formattedName} için Turistik Vize başvurusu yapanlar için gerekli belgeler:`,
            ticari: `${formattedName} için Ticari Vize başvurusu yapanlar için gerekli belgeler:`
        },
        "masraflar-baskasi-tarafindan-karsilanacak": {
            turistik: `${formattedName} için Turistik Vize başvurusu yapan ve masrafları başkası tarafından karşılanacaklar için gerekli belgeler:`,
            ticari:  `${formattedName} için Ticari Vize başvurusu yapan  ve masrafları başkası tarafından karşılanacaklar için gerekli belgeler:`
        }
    };

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, []);

    return (
        <div className="country-page">
            <header className="country-header">
                <button className="back-button" onClick={handleBack}><GoArrowLeft /></button>
                <h1>{formattedName} Vizesi - {visaType === 'turistik' ? 'Turistik Vize' : visaType === 'ticari' ? 'Ticari Vize' : visaType === 'calisma-vizesi' ? 'Çalışma Vizesi' : ""} </h1>
            </header>
            <hr className="section-divider" />
            <section className="category-detail">
                <h2>{categoryContent[category] && categoryContent[category][visaType] ? categoryContent[category][visaType].split('\n')[0] : 'Kategori Seçilmedi'}</h2>
                <p>*Seyahat tarihiniz ile başvuru tarihiniz arasında 15 gün olmalıdır.*</p>
                <p>*Kimlik fotokopi kağıdınızı, altına telefon numaranızı ve e-mail adresinizi yazarak gönderiniz*</p>
                {categoryData.length > 0 ? (
                    <ul>
                        {categoryData.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                ) : (
                    <p>Bu kategori için veri bulunamadı.</p>
                )}
                <p>
                    Detaylı bilgi almak ve başvurunuzu kolaylaştırmak için bizimle <Link to="/contact" className="contact-link">iletişime</Link> geçebilirsiniz.
                </p>
            </section>
        </div>
    );
};

export default CategoryDetailPage;