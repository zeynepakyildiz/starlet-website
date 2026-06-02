import os
import json

# Düzeltilecek kelimeler
word_map = {
    "GECERLI": "GEÇERLİ",
    "SAHIS": "ŞAHIS",
    "ISLEM": "İŞLEM",
    "CALISMA": "ÇALIŞMA",
    "FIRMANIN": "FİRMANIN",
    "HAREKETLERINI": "HAREKETLERİNİ",
    "KASELI": "KAŞELİ",
    "KAGIDINA": "KAĞIDINA",
    "IKAMETGAH": "İKAMETGAH",
    "MAAS": "MAAŞ",
    "GORMUS": "GÖRMÜŞ",
    "FOTOKOPILERI": "FOTOKOPİLERİ",
    "NUFUS": "NÜFUS",
    "CUZDANI": "CÜZDANI",
    "SIRKULERI": "SİRKÜLERİ",
    "FAALIYET": "FAALİYET",
    "SICIL": "SİCİL",
    "ISLENMIS": "İŞLENMİŞ",
    "GAZETESI": "GAZETESİ",
    "IMZALI": "İMZALI",
    "BAKIYELI": "BAKİYELİ",
    "GUNCEL": "GÜNCEL",
    "GOSTEREN": "GÖSTEREN",
    "ARAC": "ARAÇ",
    "EMEKLILIK": "EMEKLİLİK",
    "BELGESI": "BELGESİ",
    "EMEKLI": "EMEKLİ",
    "YATTIGI": "YATTIĞI",
    "LEVHASI(2021)": "LEVHASI",
    "LEVHASI(2020)": "LEVHASI",
    "LEVHASI(2019)": "LEVHASI",
    "SONUCLU": "SONUÇLU",
    "BILDIRGESI(2021)": "BİLDİRGESİ",
    "BILDIRGESI(2020)": "BİLDİRGESİ",
    "BILDIRGESI(2019)": "BİLDİRGESİ",
    "VERGI": "VERGİ",
    "YAS": "YAŞ",
    "FOTOKOPISI": "FOTOKOPİSİ",
    "DOKUMU": "DÖKÜMÜ",
    "IMZA": "İMZA",
    "FOTOGRAF": "FOTOĞRAF",
    "ÇALISTIGI": "ÇALIŞTIĞI",
    "CALISTIGI": "ÇALIŞTIĞI",
    "OGRENCI": "ÖĞRENCİ",
    "ESKI": "ESKİ",
    "TARIHTE": "TARİHTE",
    "YAZILMIS": "YAZILMIŞ",
    "ISE": "İŞE",
    "GIRIS": "GİRİŞ",
    "BILDIRGESI": "BİLDİRGESİ",
    "HIZMET": "HİZMET",
    "FIRMADAN": "FİRMADAN",
    "BIYOMETRIK": "BİYOMETRİK",
    "TARIHLERI": "TARİHLERİ",
    "GIDIS": "GİDİŞ",
    "GELIS": "GELİŞ",
    "BELIRTILMIS": "BELİRTİLMİŞ",
    "HITABEN": "HİTABEN",
    "DILEKCE": "DİLEKÇE",
    "DILEKCESI": "DİLEKÇESİ",
    "ALINMIS": "ALINMIŞ",
}

def replace_text(text: str) -> str:
    """Tek bir metindeki hatalı kelimeleri düzeltir."""
    for wrong, correct in word_map.items():
        text = text.replace(wrong, correct)
    return text

def fix_json_values(data):
    """JSON içindeki tüm string değerleri düzeltir."""
    if isinstance(data, dict):
        return {k: fix_json_values(v) for k, v in data.items()}
    elif isinstance(data, list):
        return [fix_json_values(v) for v in data]
    elif isinstance(data, str):
        return replace_text(data)
    return data

def fix_all_jsons(folder="json-files"):
    """Belirtilen klasördeki tüm JSON dosyalarındaki metinleri düzeltir."""
    for filename in os.listdir(folder):
        if filename.endswith(".json"):
            path = os.path.join(folder, filename)
            with open(path, "r", encoding="utf-8") as f:
                data = json.load(f)
            fixed_data = fix_json_values(data)
            with open(path, "w", encoding="utf-8") as f:
                json.dump(fixed_data, f, ensure_ascii=False, indent=4)
            print(f"Düzeltildi: {filename}")

if __name__ == "__main__":
    fix_all_jsons("json-files")
