# Incident Response

**name:** incident-response
**description:** Production sorunlarında triyaj, içerme, düzeltme ve post-mortem süreçlerini yönetir.
**use-when:** Production'da hata, crash, beklenmeyen davranış, kullanıcı şikayeti olduğunda

---

## Overview

KPSS uygulaması production'a çıktığında oluşabilecek sorunları yönetmek için. 4 aşamalı kriz yönetimi.

## When to Use

- Uygulama crash ettiğinde
- Kullanıcı verisi kaybolduğunda
- Beklenmeyen davranış tespit edildiğinde
- Performans sorunu yaşandığında

## Process

### Aşama 1: Triyaj (Triage)

```
1. Sorun ne? (Crash, hata, yanlış sonuç?)
2. Etki ne kadar? (Tüm kullanıcılar, bir kısım, tek kullanıcı?)
3. Öncelik ne? (P0 = hemen, P1 = bu gün, P2 = bu hafta)
```

```markdown
## Triyaj Raporu

**Tarih:** [YYYY-MM-DD HH:MM]
**Bildiren:** [Kullanıcı / Monitoring / Kendin]

**Sorun:** [Kısa açıklama]
**Etki:** [% kullanıcı etkileniyor]
**Öncelik:** [P0/P1/P2]
**Platform:** [iOS / Android / Her ikisi]

**İlk analiz:**
- Sorun reproducible mı?
- Ne zaman başladı?
- Son deployment ne zaman?
```

### Aşama 2: İçerme (Containment)

```
Amac: Hasarı sınırla, daha fazla kullanıcı etkilenmesini engelle
```

```markdown
## İçerme Adımları

### Hızlı Müdahale
1. [ ] Feature flag varsa kapat
2. [ ] Yeni deployment'ı durdur
3. [ ] Eski sürüme rollback (mümkünse)
4. [ ] Kullanıcı bildirimi gerekli mi?

### Veri Koruma
1. [ ] Veri kaybı var mı? (Backup kontrol et)
2. [ ] Veritabanı integrity kontrolü
3. [ ] Migration rollback gerekli mi?

### İletişim
1. [ ] Stakeholder'lara bilgi ver
2. [ ] Timeline belirle
3. [ ] Status page güncelle (varsa)
```

### Aşama 3: Düzeltme (Fix)

```
Adım adım düzeltme, her adımı test et
```

```markdown
## Düzeltme Planı

### Kök Neden
[Bulunan kök neden]

### Düzeltme Adımları
1. [ ] Hotfix branch oluştur
2. [ ] Düzeltmeyi uygula
3. [ ] Birim testleri ekle/güncelle
4. [ ] Test ortamında doğrula
5. [ ] Staging'de smoke test
6. [ ] Production'a deploy

### Rollback Planı
[Deployment başarısız olursa ne yapılacak]
```

### Aşama 4: Post-Mortem

```
Öğrenilen dersleri kaydet, tekrarı önle
```

```markdown
## Post-Mortem

**Olay:** [Sorun]
**Tarih:** [YYYY-MM-DD]
**Süre:** [Ne kadar sürdü]
**Etki:** [Kaç kullanıcı etkilendi]

### Timeline
- [HH:MM] Sorun tespit edildi
- [HH:MM] Triyaj tamamlandı
- [HH:MM] İçerme uygulandı
- [HH:MM] Düzeltme deploy edildi
- [HH:MM] İzleme normal

### Kök Neden
[Neden bu sorun oldu]

### Yapılan Düzeltme
[Nasıl düzeltildi]

### Önleme
1. [ ] Bu sorun nasıl önlenir?
2. [ ] Monitoring nasıl iyileştirilir?
3. [ ] Test coverage nasıl artırılır?

### Action Items
- [ ] Yeni test ekle
- [ ] Monitoring alert ekle
- [ ] Dokümantasyon güncelle
```

---

## KPSS Özel Incident Senaryoları

### Senaryo 1: Sınav Crash
```
Sorun: Kullanıcı sınavdayken uygulama crash ediyor
Öncelik: P0 (kullanıcı sınavını kaybedebilir)
İçerme: Sınav devam ediyorsa, cevapları kaydet ve devam et
```

### Senaryo 2: Net Hesaplama Hatası
```
Sorun: Net hesaplaması yanlış (ör: 10 doğru, 4 yanlış = 8.5 yerine 9)
Öncelik: P1 (yanlış sonuç gösterimi)
İçerme: Hesaplama fonksiyonunu isolated et
Düzeltme: calculateNet fonksiyonunu kontrol et
```

### Senaryo 3: Veri Kaybı
```
Sorun: Kullanıcının ilerleme verileri silindi
Öncelik: P0 (geri döndürülemez veri kaybı)
İçerme: Migration'ı durdur, backup kontrol et
Düzeltme: Veritabanı restore veya data recovery
```

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Sorun küçük, bekleyelim" | Küçük sorunlar büyük problemlere dönüşür. |
| "Hemen düzeltelim, analiz sonra" | Acele düzeltme = yeni hatalar. |
| "Kullanıcı iddia ediyor, kontrol edelim" | Kullanıcı her zaman haklı olmasa da, sorunu ciddiye al. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda acil müdahale gerekli:**

- Veri kaybı var veya riski var
- Çok kullanıcı etkileniyor
- Sınav gibi kritik akış etkileniyor
- Performans ciddi şekilde düştü
- Güvenlik açığı tespit edildi

---

## Critical Rule

> ⚠️ **Önce içerme, sonra düzeltme**
>
> Acele düzeltme yapma. Hasarı sınırla, sonra analiz et ve düzelt.

> 💡 **İletişim kritik:** Kullanıcıları bilgilendir, stakeholder'ları update et.