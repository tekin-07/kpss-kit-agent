# Knowledge Base Update

**name:** knowledge-base-update
**description:** Öğrenilen önemli bilgileri kalıcı hafızaya kaydeder. Oturumlar arası tutarlılık sağlar. ADR (Architecture Decision Records) oluşturur.
**use-when:** Mimari karar alındığında, bug bulunduğunda, önemli keşif yapıldığında, her oturum sonunda

---

## Overview

addyosmani'nin "documentation-and-adrs" ve mattpocock'un "grill-with-docs" prensiplerini birleştirir. Her önemli karar, bug ve keşif kaydedilir ve INDEX.md güncellenir.

## When to Use

- Yeni bir mimari karar alındığında
- Bir bug bulunup düzeltildiğinde
- Kütüphane veya API kullanımında önemli bir keşif yapıldığında
- Proje kuralları veya convention'ları değiştirildiğinde
- Her oturumun sonunda (özet olarak)
- `/grill-with-docs` sonrası (domain model güncelleme)

## Bilgi Kategorileri

### decision — Mimari Kararlar (ADR)

**Ne zaman:** Yeni bir teknoloji seçimi, mimari değişiklik, stratejik karar alındığında.

**Format:**
```markdown
# Karar: [Konu]

**Tarih:** 2026-05-09
**Karar verici:** [Kimin karar verdiği]
**Karar:** [Ne karar verildi]
**Gerekçe:** [Neden bu karar alındı]
**Alternatifler değerlendirildi:** [Diğer seçenekler ve neden reddedildi]

**Sonuç:** [Bu kararın proje üzerindeki etkisi]

**Referans:** [Varsa dökümantasyon linki]
```

**Örnek:**
```markdown
# Karar: ELO Bazlı Soru Seçimi

**Tarih:** 2026-05-09
**Karar verici:** KPSS Dev Team
**Karar:** Kullanıcının performansına göre soru zorluğu adaptif olarak ayarlanacak.
**Gerekçe:** Ezber yerine anlama odaklı öğrenmeyi teşvik etmek.
**Alternatifler değerlendirildi:**
- Rastgele seçim → kullanıcı sıkılır
- Sabit zorluk → ilerleme hissedilmez

**Sonuç:** ELO sistemi UserProgress tablosuna eklendi (eloScore kolonu).
```

### convention — Kod Standartları

**Ne zaman:** Yeni bir naming kuralı, dosya yapısı kararı, stil rehberi eklendiğinde.

**Format:**
```markdown
# Convention: [Konu]

**Tarih:** 2026-05-09
**Kural:** [Ne kural]
**Neden:** [Kuralın amacı]
**Örnek:** [Doğru ve yanlış örnekler]
```

**Örnek:**
```markdown
# Convention: Repository Dosya Adlandırma

**Tarih:** 2026-05-09
**Kural:** Repository sınıfları PascalCase ile yazılır ve "Repository" ile biter.
**Neden:** Kolay tanımlama ve import kolaylığı.
**Örnek:**
- ✅ QuestionRepository.ts
- ✅ ProgressRepository.ts
- ❌ question_repo.ts
- ❌ progress_repository.ts
```

### bug — Bulunan Hatalar

**Ne zaman:** Bir bug bulunduğunda ve düzeltildiğinde.

**Format:**
```markdown
# Bug: [Kısa açıklama]

**Tarih:** 2026-05-09
**Ön Koşul:** [Bug hangi koşulda ortaya çıkıyor]
**Belirti:** [Ne görülüyor]
**Kök Neden:** [Neden oluşuyor]
**Düzeltme:** [Nasıl düzeltildi]
**Dosyalar:** [Etkilenen dosyalar]

**Tekrarı önlemek için:** [Gelecekte dikkat edilecek noktalar]
```

**Örnek:**
```markdown
# Bug: Timer Bellek Sızıntısı

**Tarih:** 2026-05-09
**Ön Koşul:** Sınav aktif ekranından çıkıp geri dönüldüğünde
**Belirti:** Timer iki kez çalışıyor, countdown 2x hızda
**Kök Neden:** useEffect'te clearInterval çağrılmıyor
**Düzeltme:** useEffect return'ünde clearInterval eklendi
**Dosyalar:** src/hooks/useExam.ts

**Tekrarı önlemek için:** Her setInterval için mutlaka clearInterval cleanup yaz.
```

### gotcha — Dikkat Edilmesi Gereken Tuzaklar

**Ne zaman:** Bir kütüphane veya API'nin beklenmedik davranışı keşfedildiğinde.

**Format:**
```markdown
# Gotcha: [Konu]

**Tarih:** 2026-05-09
**Tuzak:** [Ne bekleniyordu vs ne oldu]
**Detay:** [Açıklama]
**Çözüm:** [Nasıl handles edilmeli]
**Kaynak:** [link veya referans]
```

**Örnek:**
```markdown
# Gotcha: SQLite withTransactionAsync rollback

**Tarih:** 2026-05-09
**Tuzak:** withTransactionAsync içinde throw edilmeyen hatalar sessizce geçiyor
**Detay:** try-catch içinde hata yakalanıp sadece loglanırsa transaction commit edilir
**Çözüm:** Hata varsa re-throw et veya transaction'ı manuel kontrol et
**Kaynak:** expo-sqlite dokümantasyonu
```

### research — Araştırma Sonuçları

**Ne zaman:** Bir konu araştırıldığında ve önemli bilgiler keşfedildiğinde.

**Format:**
```markdown
# Research: [Konu]

**Tarih:** 2026-05-09
**Soru:** [Ne araştırıldı]
**Cevap:** [Ne bulundu]
**Kaynaklar:** [Linkler ve referanslar]
**Kullanım alanı:** [Nerede kullanılacak]
```

---

## INDEX.md Güncelleme

Her yeni dosya eklendiğinde INDEX.md güncellenmeli:

```markdown
| Tarih | Tür | Konu | Özet |
|-------|-----|------|------|
| 2026-05-09 | decision | elo-system | ELO bazlı soru seçimi kararı |
| 2026-05-09 | bug | timer-leak | Timer bellek sızıntısı düzeltildi |
| 2026-05-09 | gotcha | sqlite-transaction | withTransactionAsync rollback davranışı |
```

---

## CONTEXT.md Güncelleme

Domain model değiştiğinde (örn. yeni terim, formül), `.agent/CONTEXT.md` güncellenmeli:

```markdown
## 🔧 Slot ve Pattern Tanımları

| Pattern | Açıklama | Örnek |
|---------|----------|-------|
| `SLOT` | Doldurulacak değer | [ders_adi] |
| `[optional]` | İsteğe bağlı | [timeout=30] |
```

---

## Örnek Kullanım Senaryosu

**Oturum başı:**
```
• project-context-primer çalıştı
• INDEX.md okundu
• decision/elo-system.md yüklendi
• Bug: timer-leak hatırlanıyor
• Gotcha: sqlite-transaction biliniyor
```

**Oturum içinde:**
```
• Bug bulundu: Haptics settings hatası
• knowledge-base-update çalıştırıldı
• bug/haptics-settings.md oluşturuldu
• INDEX.md güncellendi
```

**Oturum sonu:**
```
• knowledge-base-update çalıştırıldı
• CURRENT_TASK.md güncellendi
• Önemli bulgular kaydedildi
```

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Bunu hatırlayacağım" | Hafıza yanıltır, yazılı kayıt kalıcıdır. |
| "Sadece küçük bir şey, kaydetmeye gerek yok" | Küçük şeyler büyük sorunlara dönüşür. |
| "Zaten dokümante edilmiş" | Dokümante değil, hafızada. Farklı şey. |
| "INDEX güncellemek zaman kaybı" | INDEX olmayan bilgi kayıp demek. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda bilgi kaybı riski:**

- "Hatırlıyorum" ifadesi kullanılıyor
- Dosya oluşturuldu ama INDEX güncellenmedi
- Bug düzeltildi ama bug/ dosyasına kaydedilmedi
- Karar alındı ama decision/ dosyasına yazılmadı
- Oturum sonu özet yapılmadı

---

## Çakışma Kontrolü Kuralı

⚠️ **Yeni bilgi eklenmeden önce MUTLAKA mevcut bilgilerle çakışma kontrolü yap:**

### Kontrol Prosedürü

```
1. INDEX.md tara → Aynı konuda giriş var mı?
2. Mevcut dosyaları tara → Benzer karar/bug/gotcha var mı?
3. Çakışma varsa → Mevcut dosyayı güncelle (yeni bilgiyi ekle)
4. Çakışma yoksa → Yeni dosya oluştur
```

### Çakışma Türleri

| Tür | Açıklama | Aksiyon |
|-----|----------|--------|
| **Konu çakışması** | Aynı konuda farklı kararlar | En günceli koru, eskiyi deprecated yap |
| **Tarih çakışması** | Aynı gün farklı dosyalar | Ayrı dosyalar OK (aynı tarih normal) |
| **Kategori çakışması** | Yanlış kategoride giriş | Doğru kategoriye taşı |
| **İçerik çakışması** | Aynı bilgi farklı dosyalarda | Birleştir veya en detaylısını kullan |

### Çakışma Örneği

```markdown
# ❌ YANLIŞ — Çakışma kontrolü yapılmadı
Yeni: decision/new-elo-system.md (aynı konuda)
Mevcut: decision/elo-system.md (zaten var!)

# ✅ DOĞRU — Çakışma tespit edildi
1. kontrol: decision/elo-system.md zaten var
2. karar: Mevcut dosyayı güncelle (yeni bilgiyi ekle)
3. sonuç: decision/elo-system.md → güncellendi, new-elo-system.md OLUŞMADI
```

### Deprecated İşaretleme

Bir karar veya kural değiştiğinde eski dosyayı silme, deprecated işaretle:

```markdown
# ⚠️ DEPRECATED — 2026-05-15 tarihinde güncellendi
# Yeni sürüm: decision/elo-system-v2.md

**Eski karar:** [eski içerik]
**Neden deprecated:** [açıklama]
**Yenisini kullan:** decision/elo-system-v2.md
```

---

## Kurallar

- ✅ **Önemli her şeyi kaydet** — "bunu hatırlayacağım" yanılgısı
- ✅ **Doğru kategoriyi kullan** — karar ≠ bug ≠ convention ≠ gotcha
- ✅ **INDEX.md'yi güncellle** — her yeni dosya için
- ✅ **CONTEXT.md'yi güncelle** — domain model değiştiğinde
- ✅ **Çakışma kontrolü yap** — yeni eklemeden önce mevcut tara
- ❌ **Sıradan logları kaydetme** — sadece kalıcı bilgiler
- ❌ **Otantik olmayan bilgi kaydetme** — sadece doğrulanmış bilgiler