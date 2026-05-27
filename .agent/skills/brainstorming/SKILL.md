# Brainstorming

**name:** brainstorming
**description:** Sokratik yöntemle özellik ve tasarım fikirlerini rafine eder. Scope dokümanı üretir.
**use-when:** Yeni özellik veya proje fikri olduğunda, scope belirsiz olduğunda

---

## Overview

Belirsiz fikirleri yapılandırılmış bir scope dokümanına dönüştürür. "Ne yapmalıyız?" sorusundan "Nasıl yapacağız?" a geçişi sağlar.

## When to Use

- "Şöyle bir şey olsa" dendiğinde
- Yeni feature fikri sunulduğunda
- Scope doc oluşturulması gerektiğinde
- Birden fazla yaklaşım olduğunda

## Process

### 1. Anlama (Understanding)

```
1. Kullanıcının hedefi ne?
2. Neden bu feature gerekiyor?
3. Mevcut durum ne?
4. Beklenen sonuç ne?
```

```markdown
## Anlama

**Öneri:** [Kullanıcının fikri]

### Sorular ve Cevaplar

**Q: Bu feature ile ne elde etmeyi düşünüyorsunuz?**
A: [Kullanıcının cevabı]

**Q: Mevcut sistemde bu iş nasıl yapılıyor?**
A: [Şu anki çözüm veya yokluk]

**Q: Bu feature'ın başarısını nasıl ölçeceğiz?**
A: [Metrik veya kriter]

**Q: Kullanıcı kim? (KPSS adayı, admin?)**
A: [Hedef kitle]
```

### 2. Alternatif Değerlendirme

```markdown
## Alternatifler

### Seçenek A: [Yaklaşım A]
**Avantajları:**
- [ ] Avantaj 1
- [ ] Avantaj 2

**Dezavantajları:**
- [ ] Dezavantaj 1
- [ ] Dezavantaj 2

**Tahmini maliyet:** [Düşük/Orta/Yüksek]

### Seçenek B: [Yaklaşım B]
**Avantajları:**
- [ ] Avantaj 1

**Dezavantajları:**
- [ ] Dezavantaj 1

**Tahmini maliyet:** [Düşük/Orta/Yüksek]
```

### 3. Risk Analizi

```markdown
## Risk ve Engelleyiciler

### Bilinen Riskler
| Risk | Olasılık | Etki | Çözüm |
|------|----------|------|-------|
| [Risk 1] | [Düşük/Orta/Yüksek] | [Düşük/Orta/Yüksek] | [Çözüm] |

### Bilinmeyenler (Unknowns)
- [ ] [Bilinmeyen 1]
- [ ] [Bilinmeyen 2]
```

### 4. Scope Doc Çıktısı

```markdown
## Scope Doc: [Feature Adı]

**Tarih:** [YYYY-MM-DD]
**Versiyon:** 1.0

### Özet
[1-2 cümle ile ne yapılacak]

### Kapsam (In Scope)
1. [Madde 1]
2. [Madde 2]

### Kapsam Dışı (Out of Scope)
1. [Madde 1]
2. [Madde 2]

### Başarı Kriterleri
- [ ] Kriter 1
- [ ] Kriter 2

### Teknik Yaklaşım
[Nasıl yapılacak]

### Timeline
[Varsa tahmini süre]

### Onay
[Yukarıdaki scope doc'u onaylandığında → writing-plans]
```

---

## KPSS Örnek Senaryo

### Kullanıcı İsteği
"Öğrencilerin zorlandığı soruları takip etmek istiyorum"

### Sokratik Diyalog

```
Agent: "Zorlandıkları sorular" derken tam olarak ne kastediyorsunuz?"
User: "Yanlış cevapladıkları sorular"

Agent: "Sadece yanlış cevaplar mı, yoksa zor sorular da var mı?"
User: "Zor sorular da olsun, tekrar edilmesi gereken sorular"

Agent: "Zorluğu nasıl belirleyeceğiz?"
User: "3 kez üst üste yanlış yapılırsa zor olsun"

Agent: "Bu zor soruları nasıl göreceğiz?"
User: "Konular sayfasında zor sorular badge ile göstersin"

Agent: "Başarı kriteri ne olsun?"
User: "Badge görünüyor ve tıklanabilir"
```

### Çıktı Scope Doc

```markdown
## Scope Doc: Zor Soru Takibi

**Tarih:** 2026-05-10

### Özet
Kullanıcının 3+ kez yanlış cevapladığı soruları "zor" olarak işaretle ve konu sayfasında göster.

### Kapsam
1. Yanlış cevap takibi (UserProgress tablosu)
2. Zor soru badge hesaplaması (3 yanlış = zor)
3. Konular sayfasında badge gösterimi
4. Badge tıklanınca zor sorulara git

### Kapsam Dışı
- Otomatik tekrar önerisi
- Zor soru istatistikleri (v2.2'de)
- ELO bazlı zorluk hesaplama (ayrı feature)

### Başarı Kriterleri
- [ ] 3 yanlış cevap = soru zor olarak işaretlenir
- [ ] Konular sayfasında zor badge görünür
- [ ] Badge tıklanınca zor sorular listesi açılır
- [ ] TypeScript hatası yok

### Teknoloji
- QuestionRepository.getHardQuestions() metodu
- Topics ekranında badge gösterimi
- useQuestions hook'unda zor hesaplama
```

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Fikir açık, brainstorming gereksiz" | Net fikir = yazılmış fikir. Yazılmamış = belirsiz. |
| "Zaman kaybı, hemen kod yazalım" | 30 dk brainstorming = 4 saat rework önler. |
| "Kullanıcı ne istediğini biliyor" | Kullanıcı'nın bildiği = koda dönüşmüş olan değil. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda daha fazla brainstorming gerekli:**

- "Nasıl yapacağımızı bilmiyorum" deniliyor
- Birden fazla yaklaşım var ve hangisi seçileceği belirsiz
- Başarı kriteri tanımlanmamış
- Riskler düşünülmemiş
- "Bir şekilde çalışır" tutumu

---

## Critical Rule

> ⚠️ **Fikir → Yazılı → Kod**
>
> Beyin fırtınası yapılmadan kod yazılmaz. Scope doc onaylanmadan planning başlamaz.

> 💡 **Çıktı her zaman yazılı olmalı:** Slack mesajı veya ses kaydı = geçici. Scope doc = kalıcı.