# Karar: ELO Bazlı Adaptif Soru Seçimi

**Tarih:** 2026-05-09
**Status:** active
**Karar verici:** KPSS Dev Team

## Karar

KPSS soru çözüm sistemi, kullanıcının performansına göre soru zorluğunu
adaptif olarak ayarlayacak. Her soru çözümünde ELO skoru güncellenecek.

## Gerekçe

1. **Ezber yerine anlama:** Sabit zorlukta kullanıcı ezber yapabilir
2. **İlerleme hissi:** Zorlanma = öğrenme, kolay = sıkıcı
3. **Kişiselleştirme:** Her kullanıcının seviyesine göre soru sunumu
4. **Sınav hazırlığı:** Gerçek sınavda beklenmedik soru tipleri ile karşılaşma riski

## Teknik Detay

### ELO Sistemi
```
Başlangıç ELO'su: 1200
Kazanma → +10-30 (sorunun ELO'suna göre)
Kaybetme → -10-30
```

### Soru Zorluğu Eşleme
```
Kullanıcı ELO < 1100 → EASY sorular
Kullanıcı ELO 1100-1300 → MEDIUM sorular
Kullanıcı ELO > 1300 → HARD sorular
```

### UserProgress Tablosu
```sql
ALTER TABLE UserProgress ADD COLUMN eloScore REAL DEFAULT 1200;
```

## Sonuç

- `ProgressRepository.updateElo()` metodu eklendi
- `QuestionRepository.getAdaptiveQuestion()` metodu eklendi
- Soru seçiminde ELO bazlı filtre aktif

## Alternatifler Değerlendirildi

1. **Rastgele seçim:** Kullanıcı sıkılır, ilerleme hissedilmez
2. **Sabit zorluk:** Ezber yapmayı teşvik eder
3. **Ders bazlı sıralama:** Konu sıralaması排他 olabilir