# Pusula — BIST Değer Araştırma Platformu

Pusula, Borsa İstanbul şirketlerini değerleme, finansal sağlık, faaliyet
kalitesi, kârlılık, kurumsal güven ve piyasa riski boyutlarında incelemek için
hazırlanmış bir araştırma arayüzü prototipidir.

> Bu proje yatırım tavsiyesi üretmez. Ekrandaki şirketler ve sayılar, ürün
> deneyimini ve puanlama yaklaşımını göstermek amacıyla oluşturulmuş temsili
> verilerdir.

## Çalıştırma

Harici bağımlılık bulunmaz. Proje kökünde basit bir HTTP sunucusu başlatın:

```bash
python3 -m http.server 4173
```

Ardından `http://localhost:4173` adresini açın.

## Kontroller

```bash
npm test
```

## İlk MVP'nin kapsamı

- Güven düzeltilmiş değer puanına göre günlük 20 şirketlik araştırma listesi
- Değerleme, finansal sağlık, faaliyet kalitesi, kârlılık ve güven alt skorları
- Manipülasyon ve veri güveni riskleri
- Sektör, kategori ve arama filtreleri
- Her şirket için kaynaklı günlük değerlendirme, olumlu faktörler ve riskler
- Puanlama metodolojisini açıklayan şeffaf model görünümü

## Sonraki aşama

Temsili veri katmanı; lisans koşulları doğrulandıktan sonra KAP, Borsa İstanbul
ve SPK kaynaklarından gelen zaman damgalı verilerle değiştirilmelidir. Yapay
zekâ yorumları yalnızca doğrulanmış kaynaklardan beslenmeli ve her çıkarım,
kullanıcıya kaynak bağlantısıyla sunulmalıdır.
