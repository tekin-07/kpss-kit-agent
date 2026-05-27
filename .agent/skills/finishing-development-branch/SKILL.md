# Finishing Development Branch

**name:** finishing-development-branch
**description:** Development branch'ini tamamlar. Test doğrulaması, branch temizliği ve merge/PR seçeneklerini sunar.
**use-when:** Branch üzerindeki iş tamamlandığında, merge öncesi

---

## Overview

Her geliştirme branch'i sistematik olarak tamamlanmalı. Testler geçmeli, temiz branch hazır olmalı.

## When to Use

- Tüm planlanan görevler tamamlandığında
- Branch merge veya PR öncesi
- `/finish` veya "branch'i bitirdim" denildiğinde

## Process

### 1. Test Doğrulama

```bash
# Zorunlu kontroller
npx tsc --noEmit          # TypeScript
npm test                   # Unit tests
npm run lint              # Linting
```

**Kriter:** Tüm testler yeşil, sıfır hata.

### 2. Branch Temizliği

```
[ ] console.log temizlendi
[ ] debugger kaldırıldı
[ ] Gereksiz import yok
[ ] Yorumlar güncel
[ ] CHANGELOG veya commit body güncel
```

### 3. Son Kontroller

```markdown
## Pre-Merge Kontrol Listesi

### Fonksiyonel
- [ ] Tüm [VERIFY] kontrolleri geçti
- [ ] Happy path test edildi
- [ ] Edge case'ler düşünüldü

### Teknik
- [ ] TypeScript hata yok
- [ ] Lint warning yok (error seviyesi)
- [ ] Build başarılı

### KPSS Özel
- [ ] Net hesaplama doğru (correct - wrong × 0.25)
- [ ] Spaced repetition aralıkları doğru
- [ ] Türkçe string'ler eksiksiz

### Performans
- [ ] FlatList optimize
- [ ] Timer cleanup mevcut
- [ ] Memory leak yok
```

### 4. Merge Seçenekleri

```markdown
## Branch Tamamlandı

**Branch:** feature/exam-timer
**Commit sayısı:** 7
**Son commit:** feat(exam): add countdown timer

### Merge Seçenekleri

1. ** Squash and Merge (Önerilen)**
   - Tüm commit'leri tek commit'e birleştir
   - Clean history, anlaşılır commit message
   - `git merge --squash feature/exam-timer`

2. ** Rebase and Merge**
   - Commit'leri linear history'ye ekle
   - Detaylı history korunur
   - `git rebase main && git merge --ff-only`

3. ** Regular Merge**
   - Tüm commit'leri koru
   - Branch history korunur (karışık olabilir)
   - `git merge feature/exam-timer`

### Öneri
**KPSS için Squash and Merge tercih edilmeli** — temiz, anlaşılır history.
```

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Testler geçiyor, hızlı merge edelim" | Sadece unit test yetmez, integration veya smoke test gerekebilir. |
| "Sadece küçük değişiklik, review gereksiz" | Beyonce Rule: Değişiklik sevildiyse, test konmalı. |
| "Branch zaten temiz, son kontrol boşa" | Son kontrol kaçırılan hataları yakalar. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda merge etme:**

- Testler kırmızı
- TypeScript hataları var
- Build başarısız
- Bilinen bug'lar var
- Review tamamlanmadı

---

## Critical Rule

> ⚠️ **Test geçmedi = Merge etme**
>
> Branch ancak tüm testler yeşil ve code review tamamlandığında merge edilmeli.

> 💡 **Pro tip:** Her branch'i kısa tut (~1-3 gün). Büyük branch'ler = büyük risk.