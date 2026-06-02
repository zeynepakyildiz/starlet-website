import os
import json
import re

# JSON dosyalarının bulunduğu klasör
directory = "./json-files"

# Başındaki "1. ", "23." gibi numaraları kaldıran regex
def remove_leading_numbers(text):
    return re.sub(r"^\d+\.\s*", "", text)

for filename in os.listdir(directory):
    if filename.endswith(".json"):
        filepath = os.path.join(directory, filename)
        with open(filepath, "r", encoding="utf-8") as file:
            data = json.load(file)

        # Ülkeleri tara
        for country_key, country_data in data.get("countries", {}).items():
            for visa_type in ["turistik", "ticari"]:
                if visa_type in country_data and "categories" in country_data[visa_type]:
                    for cat_key, items in country_data[visa_type]["categories"].items():
                        cleaned_items = [remove_leading_numbers(i) for i in items]
                        country_data[visa_type]["categories"][cat_key] = cleaned_items

        # Temizlenmiş veriyi geri yaz
        with open(filepath, "w", encoding="utf-8") as file:
            json.dump(data, file, ensure_ascii=False, indent=4)

        print(f"Temizlendi: {filename}")

print("Tüm JSON dosyalarındaki maddelerin başındaki numaralar kaldırıldı.")
