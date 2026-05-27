# Prompt Enhancer

**name:** prompt-enhancer
**description:** Belirsiz veya eksik istekleri netleştirir. Kapsamı analiz eder, eksik boyutları tamamlar.
**use-when:** Kullanıcı isteği belirsiz veya eksik olduğunda, scope net değilken

---

## Overview

Kullanıcının belirsiz isteklerini net, uygulanabilir formata dönüştürür. Scope netleştirme ve requirement gathering.

## When to Use

- "Bir sınav ekranı yap" dendiğinde (belirsiz)
- "Biraz iyileştir" dendiğinde (eksik)
- "Şunu da ekle" dendiğinde (kapsam genişliyor)
- İstekte netlik eksik olduğunda

## Process

### 1. Netleştirme Soruları

```markdown
## Prompt Analizi

**Orijinal İstek:** [Kullanıcının isteği]

### Eksik Boyutlar
1. **Kapsam:** Tam olarak ne yapılacak?
2. **Başarı kriteri:** "Tamamlandı" nasıl anlaşılacak?
3. **Constraint'ler:** Teknik sınırlar neler?
4. **Priority:** Hangi özellikler kritik?

### Sorulacak Sorular

1. "Sınav ekranı" derken tam olarak ne kastediyorsunuz?
   - Setup ekranı mı? (soruların seçimi)
   - Aktif sınav ekranı mı? (soru çözümü)
   - Sonuç ekranı mı?
   - Tümü mü?

2. "Çalışması lazım" derken ne kastediyorsunuz?
   - Timer çalışsın mı?
   - Net hesaplansın mı?
   - Geçmişe kaydedilsin mi?

3. Herhangi bir constraint var mı?
   - Mevcut kod tabanına uyum?
   - Performans beklentisi?
   - Test gereksinimi?
```

### 2. Scope Doc Oluşturma

```markdown
## Scope Doc: [Proje Adı]

**Tarih:** [YYYY-MM-DD]
**İstek:** [Orijinal prompt]
**Netleştiren:** [Agent]

### 1. Ne Yapılacak (Kapsam)
[Net açıklama]

### 2. Ne Yapılmayacak (Out of Scope)
[Explicit olarak belirt]

### 3. Başarı Kriterleri
- [ ] Kriter 1
- [ ] Kriter 2
- [ ] Kriter 3

### 4. Teknik Constraint'ler
- [ ] Mevcut tech stack kullanılacak
- [ ] API uyumluluğu şart
- [ ] Performans gereksinimi: [X]

### 5. Risk ve Belirsizlikler
- [ ] Risk 1: [Açıklama]
- [ ] Risk 2: [Açıklama]

### 6. Onay Bekleniyor
[Yukarıdaki scope doc'u onaylandığında devam et]
```

---

## KPSS Özel Netleştirme

### Sınav Ekranı İsteği Örneği

```
❌ Belirsiz: "Sınav ekranı yap"

✅ Netleştirilmiş: "app/exam/active.tsx oluştur.
- Timer 130 dakika countdown
- Soru kartları FlatList ile
- Cevap seçimi ve geçiş
- Sonuç kaydetme (ExamRepository.createExam)
- [VERIFY] kontrol listesi ile tamamla"
```

### Soru Ekleme İsteği Örneği

```
❌ Belirsiz: "Türkçe sorusu ekle"

✅ Netleştirilmiş: "Seed data'ya 10 yeni TURKISH sorusu ekle.
- Konu: Dilbilgisi (5), Anlatım (5)
- Zorluk: EASY (5), MEDIUM (3), HARD (2)
- Her soru: text, options[], correctAnswer, explanation, difficulty
- TypeScript interface'e uygun
- Seed fonksiyonunda test edilecek"
```

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Ne istediğimi biliyorum, hemen başla" | Belirsiz istek = belirsiz sonuç. Netleştir. |
| "Az soru sormak zaman kaybı" | 5 dk netleştirme = 1 saat rework önler. |
| "İstemci zaten ne istediğini biliyor" | İstemci'nin bildiği = yazılımcının anladığı değil. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda netleştirme şart:**

- "Bir şey yap" dendiğinde (ne?)
- "Biraz iyileştir" dendiğinde (neyi?)
- "Şunu da ekle" dendiğinde (scope genişliyor)
- Başarı kriteri belirtilmemiş
- "Nasılsa anlarsın" tutumu

---

## Critical Rule

> ⚠️ **Belirsiz = Başlama**
>
> Netleştirmeden başlama. 5 soru = 1 saat rework önler.

> 💡 **Doğru soru örneği:** "Bu özelliği ilk kez kullanan biri nasıl anlar ki tamamlandı?"