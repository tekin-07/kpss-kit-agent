# Güvenlik Kuralları

## Kritik Komutlar — Onay Zorunlu

### Veritabanı İşlemleri
```
🚨 ONAY ALINMASI GEREKEN:

1. DROP TABLE / DROP INDEX
   → Tüm veri kaybı riski
   → Recovery planı gerekli

2. DELETE FROM ( koşulsuz veya büyük koşul)
   → Geri döndürülemeyecek veri kaybı
   → Yedek backup gerekli

3. TRUNCATE TABLE
   → Tablo içeriğinin tamamen silinmesi
   → Migration öncesi kontrol gerekli

4. ALTER TABLE DROP COLUMN
   → Veri kaybı riski
   → Geriye dönük uyumluluk kontrolü
```

### Dosya Sistem İşlemleri
```
🚨 ONAY ALINMASI GEREKEN:

1. rm -rf (herhangi bir dizin)
   → Geri döndürülemeyecek silme
   → Önce ls ile kontrol et

2. git push --force (ana branch)
   → Commit geçmişi kaybı
   → Sadece acil durumlarda

3. npm install --force / --legacy-peer-deps
   → Bağımlılık çakışmaları
   → Düzgün çalışıyor doğrula
```

### Yapı Değişiklikleri
```
🚨 ONAY ALINMASI GEREKEN:

1. package.json değişiklikleri
   → Eklenen: Kullanım kontrolü
   → Silinen: Bağımlılık kontrolü

2. Veritabanı migration'ları
   → Yukarı ve aşağı migration testi
   → Rollback planı hazır olmalı

3. App bundle veya build değişiklikleri
   → Testflight/App Store etkisi
   → Geri alma stratejisi
```

## Onay Süreci

### Adım 1: Risk Değerlendirmesi
```
1. Ne yapılacak? (net ifade)
2. Ne kaybedilecek? (geri dönüşü var mı?)
3. Kurtarma planı nedir?
```

### Adım 2: Onay İste
```
Kullanıcıya göster:
"⚠️ Bu komut veri kaybına yol açabilir:
- Komut: DROP TABLE UserProgress
- Risk: Tüm çözüm geçmişi silinir
- Kurtarma: Yedek yok (silinen geri alınamaz)

Devam etmek istiyor musunuz? (Evet/Hayır)"
```

### Adım 3: Onay Sonrası
```
- Komutu çalıştır
- Sonucu doğrula
- Hata varsa hemen raporla
```

## Hassas Veri Kuralları

### API Key ve Token Yönetimi
```
✅ DOĞRU:
- .env dosyasında sakla
- .env.example'de açıklama
- .gitignore'a .env ekle

❌ YANLIŞ:
- API key'leri kodda yazma
- Commit'e hassas bilgi ekleme

KPSS Projesi için:
# .env
# KPSS_VERBOSE_DEBUG=true → Debug modu (geliştirme için)
KPSS_VERBOSE_DEBUG=false
```

### Kullanıcı Verisi
```
✅ DOĞRU:
- Kullanıcı input'ları sanitize et
- SQL injection koruması (parametreli sorgular)
- XSS koruması

❌ YANLIŞ:
- Kullanıcı input'unu direkt SQL'e koyma
- innerHTML kullanımı
```

## Deployment Güvenliği

### Pre-Deployment Kontrolleri
```
✅ Zorunlu kontroller:

1. Hassas veri kontrolü
   - .env dosyaları commit edilmemiş mi?
   - API key'leri kodda yok mu?

2. Build testi
   - npx expo export --platform ios
   - Hata yoksa devam et

3. Rollback planı
   - Son çalışan build mevcut mu?
   - Migration rollback hazır mı?
```

### Post-Deployment
```
✅ Zorunlu:
1. Hata izleme aktif
2. Log monitorlaması
3. Kullanıcı feedback kanalı
```

## Veritabanı Güvenliği (SQLite)

### Parametreli Sorgular
```
✅ DOĞRU:
await db.runAsync(
  'SELECT * FROM Question WHERE subject = ?',
  [subject]
);

❌ YANLIŞ:
await db.runAsync(
  `SELECT * FROM Question WHERE subject = '${subject}'`
); // SQL injection riski
```

### Migration Güvenliği
```
✅ DOĞRU:
- Mevcut veri korunmalı
- Up ve Down migration'lar yazılmalı
- Test ortamında önce çalıştır

❌ YANLIŞ:
- Kolon silme veya değiştirme (veri kaybı)
- Tablo yeniden oluşturma (veri kaybı)
```