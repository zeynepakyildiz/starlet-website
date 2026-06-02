import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import VisaCarousel from '../components/VisaCarousel';
import References from '../components/References';

const Home = () => {
  return (
    <div className="home">
      <h1>Hoş Geldiniz! Turizm ve Vize Hizmetleri</h1>
      <p>
        Profesyonel vize işlemleri ve turizm hizmetleri sunuyoruz. Hızlı, güvenilir ve kolay başvuru süreçleriyle yanınızdayız.
      </p>
      <p>
        Bizimle seyahat planlarınızı güvenle oluşturabilir, vize işlemlerinizi profesyonel ekibimizle hızlıca tamamlayabilirsiniz.
        Türkiye'nin her köşesinden ve dünyadan müşterilerimize hizmet veriyoruz.
      </p>
      <Link to="/services" className="btn">Hizmetlerimizi Keşfedin</Link>
      <VisaCarousel className="visa-carousel" />
      <div className="four-squares">
        <div className="square">
          <h3>Evrak Yükünü Üzerinizden Atın</h3>
          <p>Evrakların hazırlanmasında Starlet Seyahat yanınızda.</p>
        </div>
        <div className="square">
          <h3>Vize Danışmanlık Hizmeti</h3>
          <p>Tüm adımlarda sizi bilgilendirir ve yönlendirir.</p>
        </div>
        <div className="square">
          <h3>Güler Yüzlü Hizmet</h3>
          <p>Önceliğimiz sizin mutluluğunuz.</p>
        </div>
        <div className="square">
          <h3>Yüksel Başarı ve Tutarlılık</h3>
          <p>Uzman kadromuz ile hizmetinizdeyiz.</p>
        </div>
      </div>
      <div className="services-section">
        <h2>Hizmetlerimiz</h2>
        <hr className='section-divider'/>
        <div className="services-container">
          <div className="service-card">
            <h3>Bireysel vize danışmanlığı</h3>
            <p>Yurt dışı tatiline çıkmak istiyorsanız ama vize işlemlerini göze alamıyorsanız Starlet Seyahat tüm yükü üstlenerek kolayca vize almanızda yardımcı olur. 100'den fazla ülkeye vize işlemlerini takip ediyoruz.</p>
          </div>
          <div className="service-card">
            <h3>Kurumsal vize danışmanlığı</h3>
            <p>Şirketinizin yurt dışı seyahatleri için vize süreçlerini profesyonelce yönetiyoruz. Zaman kaybetmeden vize almanızı sağlıyoruz.</p>
          </div>
          <div className='service-card'>
            <h3>Seyahat Sigortası ve Rezervasyon</h3>
            <p>Yurt içi ve yurt dışı turizm hizmetlerimizle unutulmaz seyahat deneyimleri sunuyoruz. Uçak biletinden konaklamaya, rehberlik hizmetlerinden tur paketlerine kadar her şeyi planlıyoruz.</p>
          </div>
        </div>
      </div>
      <References/>
    </div>
  );
};

export default Home;