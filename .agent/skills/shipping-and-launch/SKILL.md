# Shipping and Launch

**name:** shipping-and-launch
**description:** Release öncesi son kontroller, build doğrulama ve deployment checklist. Pre-launch validation ve shipping onayı.
**use-when:** `/ship` komutuyla, branch merge öncesi, release hazırlığında, önceki adımlar tamamlandığında

---

## Overview

Her görev veya adım tamamlandığında shipping öncesi son kontroller yapılır. Bu skill, code-review ve verification-before-completion'tan farklıdır: Bunlar geliştirme sürecinde çalışır, bu skill shipping/deployment anında çalışır.

"Faster is safer" prensibi: Küçük, sık deploy'lar büyük deploy'lardan saferdır. Ama her deploy öncesi validation şart.

## When to Use

- `/ship` komutu verildiğinde
- Branch merge öncesi (PR açmadan önce)
- Feature branch tamamlandığında
- Release hazırlığında
- "Bitirdim, deploy edebilir miyiz?" sorulduğunda

## Process

### Pre-Launch Checklist

```
1. [BUILD] → Expo build ve TypeScript kontrolü
2. [SECURITY] → Environment ve secret kontrolü
3. [DATA] → Migration ve veri bütünlüğü
4. [TEST] → Tüm testlerin geçtiğini doğrula
5. [RELEASE] → Version bump ve changelog
```

### [BUILD] Build Kontrolü

```bash
# iOS build kontrolü (varsa)
npx expo export --platform ios

# Android build kontrolü (varsa)
npx expo export --platform android

# TypeScript derleme
npx tsc --noEmit

# ESLint kontrolü
npx eslint src/ --max-warnings 0
```

**Kontrol listesi:**
- [ ] `npx tsc --noEmit` → 0 hata
- [ ] ESLint → 0 error (warning kabul edilebilir)
- [ ] Build artifact oluşturuldu (varsa)
- [ ] Bundle boyutu kabul edilebilir (< 10MB recommendation)

### [SECURITY] Güvenlik Kontrolü

```bash
# .env dosyaları kontrolü
git status | grep -E "\.env$|\.env\."

# Hardcoded secret kontrolü
grep -r "apiKey\|secret\|password\|token" src/ --include="*.ts"
```

**Kontrol listesi:**
- [ ] .env dosyaları .gitignore'da
- [ ] Hardcoded API key yok
- [ ] `npm audit` → critical/high severity yok
- [ ] Sensitive data log'lanmıyor

### [DATA] Veri Bütünlüğü Kontrolü

```bash
# Migration test (development)
npx expo-sqlite-cli migrate --dry-run

# Seed data kontrolü (varsa)
node scripts/verify-seed-data.js
```

**Kontrol listesi:**
- [ ] Migration test ortamında çalıştırıldı
- [ ] Rollback planı mevcut (varsa breaking change)
- [ ] Seed data doğrulandı
- [ ] Database schema uyumlu

### [TEST] Test Kontrolü

```bash
# Tüm testler
npm test

# Coverage (varsa)
npm run test:coverage
```

**Kontrol listesi:**
- [ ] Tüm unit testler geçiyor
- [ ] Kritik user flow'lar Manuel test edildi
- [ ] Regression yok (önceki çalışan özellikler bozulmadı)

### [RELEASE] Release Hazırlığı

```bash
# Version bump (app.json)
# CHANGELOG güncelleme
# CURRENT_TASK.md son adım işaretleme
```

**Kontrol listesi:**
- [ ] Version bump yapıldı (app.json/app.config.js)
- [ ] CHANGELOG güncellendi
- [ ] CURRENT_TASK.md son adım olarak işaretlendi
- [ ] Git tag atıldı (varsa)

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Sadece küçük bir fix, build kontrolüne gerek yok" | Build sırasında ortaya çıkan hatalar production'da 10x pahalı. |
| "Testleri zaten local'de çalıştırdım" | CI olmadan environment farkı yakalanamaz. |
| "npm audit çok zaman alıyor" | Security açığı production'da = veri kaybı, itibar kaybı. |
| "CHANGELOG sonra da yazarım" | Unutulan changelog = release notları eksik = kullanıcı hayal kırıklığı. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda shipping yapılmamalı:**

- Build hatası var
- TypeScript hatası var
- Critical security issue var
- Test başarısız
- Version bump yapılmadı
- CHANGELOG güncellenmedi
- Migration test edilmedi

---

## Ship Karar Formatı

```markdown
## Shipping Onayı

**Branch:** [branch name]
**Tarih:** [YYYY-MM-DD]
**Agent:** kpss-developer

### Kontroller

| Kategori | Durum | Kanıt |
|----------|-------|------|
| [BUILD] | ✅/❌ | TypeScript: 0 hata |
| [SECURITY] | ✅/❌ | npm audit: clean |
| [DATA] | ✅/❌ | Migration: passed |
| [TEST] | ✅/❌ | Tests: all passed |
| [RELEASE] | ✅/❌ | Version: bumped |

### Sonuç: [✅ SHIP / ❌ HOLD]

#### SHIP ise:
- Branch merge'e hazır
- CI/CD pipeline tetiklenebilir
- Kullanıcı facing değişiklikler dokümante edildi

#### HOLD ise:
- Eksik kontroller listelenmeli
- Her biri için action item yazılmalı
- Düzeltme sonrası tekrar kontrol
```

---

## Slash Commands Entegrasyonu

| Komut | Skill | Ana Prensip |
|-------|-------|-------------|
| `/ship` | shipping-and-launch | Faster is safer |
| `/finish` | finishing-development-branch | Branch'i temizle |
| `/verify` | verification-before-completion | Evidence required |

---

## Critical Rule

> ⚠️ **"Build failure = shipping failure"**
>
> Kod çalışıyor ≠ Shipping hazır
>
> Pre-launch checklist'te her kategori PASS olmalı.
> Bir kategoride FAIL = Shipping engellenir.

> 💡 **Faster is Safer:**
> Küçük, sık deploy'lar büyük, seyrek deploy'lardan daha güvenli.
> Her shipping öncesi validation şart, ama bu validation hızlı olmalı.

---

**Versiyon:** 2.1
**Son Güncelleme:** 2026-05-13