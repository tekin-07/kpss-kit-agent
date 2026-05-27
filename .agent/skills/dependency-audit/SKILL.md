# Dependency Audit

**name:** dependency-audit
**description:** Bağımlılık güvenlik taraması ve version güncelleme. Güvenlik açıklarını ve eski paketleri tespit eder.
**use-when:** Yeni paket eklemeden önce, monthly rutin kontrol, release öncesi

---

## Overview

npm paketlerinin güvenlik açıklarını ve güncelliğini kontrol eder. KPSS uygulaması için kritik.

## When to Use

- Yeni npm paketi eklemeden önce
- Aylık güvenlik rutininde
- Production deployment öncesi
- `npm install` sonrası şüpheli paket görüldüğünde

## Process

### 1. Güvenlik Taraması

```bash
# Zorunlu kontroller
npm audit                    # Güvenlik açıkları
npm audit --audit-level=high # Yüksek riskliler
npx npm-check-updates -u    # Güncelleme kontrolü
```

### 2. Paket Analizi

```markdown
## Bağımlılık Raporu

### Güvenlik Açıkları
| Paket | Versiyon | Risk | Çözüm |
|-------|----------|------|-------|
| package-a | 1.2.3 | HIGH | 1.3.0'a yükselt |
| package-b | 2.0.0 | CRITICAL | 2.1.0'a yükselt |

### Güncel Olmayan Paketler
| Paket | Mevcut | Son | Güncellenmeli mi? |
|-------|--------|-----|-------------------|
| expo | 51.x | 52.x | Evet (breaking change var) |
| react-native | 0.74 | 0.75 | Hayır (kriter değil) |

### Yeni Paket Gereksinimi
[Paket adı]: [Versiyon]
[Neden gerekli]: [Gerekçe]
[Alternatif var mı?]: [Düşünüldü mü?]
```

### 3. Karar Matrisi

```
Paket güncellemesi gerekli mi?

Güvenlik açığı VAR:
→ Güncelle (acil)
→ Alternatif paket ara
→ Kullanmayı bırak

Güvenlik açığı YOK, güncel değil:
→ Major version: dikkatli评估
→ Minor/Patch: güvenli güncelle

Şüpheli paket:
→ Npm'de indirme sayısı kontrol et
→ GitHub aktif mi?
→ Son commit ne zaman?
→ Bakımda mı?
```

---

## KPSS İçin Kritik Paketler

### Takip Edilmesi Gerekenler

| Paket | Kritik Sebep | Güncelleme Stratejisi |
|-------|---------------|---------------------|
| `expo` | Core framework | Minor/Patch güncel tut |
| `expo-sqlite` | Veritabanı | Breaking change kontrol et |
| `expo-router` | Navigasyon | Stable version kullan |
| `react-native` | Core | KPSS uyumluluğu test et |
| `typescript` | Tip sistemi | En son stable kullan |

### Riskli Kombinasyonlar

```
⚠️ DİKKAT:
- expo + react-native versiyon uyumsuzluğu
- expo-sqlite + node versi y Uyumsuzluğu
- expo-router + expo versiyon uyumsuzluğu
```

---

## Onay Gerektiren Durumlar

### Güncelleme Onayı Gerekli

```
🚨 AŞAĞIDAKİ DURUMLARDA ONAY AL:

1. Major version güncellemesi
   - Ör: expo 50 → expo 51
   - Breaking change olabilir

2. Core framework güncellemesi
   - react-native, expo-router, expo-sqlite
   - KPSS uyumluluk testi şart

3. 3+ paket güncellemesi
   - Her birini ayrı değerlendir
   - Kümülatif risk artışı

4. Tanımadığımız yeni paket
   - GitHub aktifliği kontrol et
   - 1000+ GitHub stars var mı?
   - Sorunlu geçmiş var mı?
```

### Güvenli Güncellemeler (Onay Gerekmez)

```
✅ Otomatik güncellenebilir:
- Patch version güncellemeleri (1.0.1 → 1.0.2)
- TypeScript 5.x → 5.x (minor)
- Dev dependencies (testing, linting)
- İyi bilinen stabil paketler
```

---

## Güvenlik Kontrol Listesi

```markdown
### Pre-Deployment Kontrolü

- [ ] `npm audit` sonucu temiz (HIGH veya üstü yok)
- [ ] Yeni paketlerin güvenlik açığı yok
- [ ] `npm outdated` kontrol edildi
- [ ] Lock file güncel (`package-lock.json` veya `yarn.lock`)
- [ ] KPSS kritik paketler stable version'da

### Yeni Paket Ekleme Kontrolü

- [ ] Npm versiyonu güvenilir mi?
- [ ] GitHub aktif mi? (son 6 ay commit var mı?)
- [ ] TypeScript tip tanımları mevcut mu?
- [ ] Alternatif paket araştırıldı mı?
- [ ] README ve documentation mevcut mu?
- [ ] LINCENSE dosyası var mı?
- [ ] Bakım maliyeti kabul edilebilir mi?
```

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Güncellemek için zaman yok" | Güncellememek daha pahalıya patlar. |
| "Çalışıyor, bozmayalım" | Güvenlik açıkları sessizce bekler. |
| "Sadece dev dependency, önemli değil" | Dev dependency de güvenlik riski. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda paket ekleme:**

- GitHub stars < 100 (çok yeni veya popüler değil)
- Son commit > 1 yıl (bakım yok)
- Issue'lar açık ve çözülmemiş
- Güvenlik açığı raporu var ve düzeltilmemiş
- TypeScript tipleri eksik

---

## Critical Rule

> ⚠️ **Güvenlik açığı = Hemen düzelt**
>
> `npm audit` HIGH veya üstü buldu = Deployment durdur.

> 💡 **Pre-commit hook:** Her commit öncesi `npm audit` çalıştır.