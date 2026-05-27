# Verification Before Completion

**name:** verification-before-completion
**description:** Görev tamamlandı iddiasını doğrular. "Working ≠ Done" prensibini uygular. Tüm verification kategorilerini kontrol eder. Testler kanıttır.
**use-when:** Bir görevin bittiği iddia edildiğinde, commit öncesi, PR açmadan önce, "/verify" veya "/test" komutuyla

---

## Overview

LLM'ler genellikle "çalışıyor" ile "bitti" arasındaki farkı karıştırır. Bu skill, her görev için zorunlu verification kontrolleri yapar.

Matt Pocock'un TDD pattern'i ve addyosmani'nin "verification is non-negotiable" prensibini birleştirir: Testler kanıttır, "Seems right" asla yeterli değildir.

## When to Use

- "Tamamladım", "bitti", "halledildi" denildiğinde
- Commit öncesi (otomatik tetikleyici)
- Görev sonunda (otomatik tetikleyici)
- Bir sonraki adıma geçmeden önce
- Her `/verify`, `/test` komutuyla

## Process

### 6 Aşamalı Verification

```
1. [FUNCTIONAL] → Kod çalışıyor mu?
2. [SYNTAX] → Tip hatası var mı?
3. [DATA] → Veri bütünlüğü sağlandı mı?
4. [NAV] → Navigasyon doğru mu?
5. [UI] → Tema/UI tutarlı mı?
6. [PERF] → Performans kabul edilebilir mi?
```

### Her Kategori İçin Kontrol Listesi

#### [FUNCTIONAL] Fonksiyonel Doğrulama

- [ ] Kullanıcı akışı baştan sona test edildi
- [ ] Happy path çalışıyor
- [ ] Error states ele alındı
- [ ] Edge case'ler düşünüldü
- [ ] Beyonce Rule: Değişiklik sevildiyse, test konmalı

#### [SYNTAX] Sözdizimi Doğrulama

- [ ] TypeScript derleme hatası yok (`npx tsc --noEmit`)
- [ ] ESLint hatası yok (`npx eslint`)
- [ ] Import'lar doğru sıralanmış
- [ ] Tip tanımları mevcut

#### [DATA] Veri Bütünlüğü

- [ ] Database migration çalıştı
- [ ] Schema doğru (foreign keys, constraints)
- [ ] Default değerler ayarlandı
- [ ] Index'ler oluşturuldu
- [ ] CONTEXT.md formülleri doğru uygulandı (Net hesaplama, ELO, SR)
- [ ] dailyGoal default: 70 (v2'de 20 idi)
- [ ] DAILY_GOAL_OPTIONS = [40, 70, 100] (v2'de [10, 20, 30] idi)

#### [NAV] Navigasyon Doğrulama

- [ ] Tüm route'lar erişilebilir
- [ ] Deep link'ler çalışıyor
- [ ] Geri butonu doğru çalışıyor
- [ ] Tab bar doğru konumlandırılmış
- [ ] Route parametreleri doğru parse ediliyor
- [ ] `{ pathname, params }` object format kullanılıyor (string birleştirme yasak)
- [ ] ROUTES.QUICK_SCAN mevcut, ROUTES.SURVIVAL yok

#### [UI] Tema/UI Doğrulama (v2.3)

- [ ] Karanlık/açık mod tutarlı (`useTheme()` kullanılıyor)
- [ ] Font boyutları okunabilir
- [ ] Touch target'lar yeterli büyüklükte (min 44pt)
- [ ] Renk paleti proje standartlarına uygun
- [ ] Odak Modu çalışıyor (`focusMode` — osymMode değil)
- [ ] Sıfır emoji tüm bileşenlerde
- [ ] Sıfır gradient arka plan
- [ ] fontWeight max '700' — 800/900 yok
- [ ] Brand rengi mavi ailesi (darkMode'da '#60A5FA', asla indigo/mor)
- [ ] Sıfır hardcoded hex (exception: _layout.tsx loading screen)
- [ ] Shadow elevation max 2
- [ ] Tüm touch target'lar ≥44dp, primary ≥48dp
- [ ] ROUTES.QUICK_SCAN var, ROUTES.SURVIVAL yok

> 📖 **Referans:** UI kontrolleri için `.agent/knowledge/mobile-design.md` dosyasına bak (MFRI, Touch Target, Thumb Zone)

#### [PERF] Performans Doğrulama

- [ ] FlatList optimized (getItemLayout, keyExtractor)
- [ ] Memory leak yok (timer cleanup, subscription unsubscribe)
- [ ] Lazy loading uygulandı (gerekliyse)
- [ ] Bundle boyutu kabul edilebilir

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Test etmedim ama çalışması lazım" | "Lazım" kanıt değil. Test et, sonra "bitti" de. |
| "Benim cihazımda çalışıyor" | Sadece senin cihazında çalışması yeterli değil. |
| "Syntax hatası varsa zaten görürüm" | TSC yakalamasa bile runtime hatası olabilir. |
| "Performans sonra hallederim" | Tech debt erken ödenmeli, geciktirme maliyetli. |
| "Test yazmak zaman kaybı" | Test yazmayan kodu 10x fazla debug eder. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda verification eksik:**

- Sadece "çalışıyor" deniliyor, kanıt yok
- Test kodu yazılmadı
- TypeScript hatası görmezden geliniyor
- Runtime error log'ları okunmadı
- UI tema kontrolü yapılmadı (useTheme() kullanımı, dark/light tutarlılığı)
- "Seems right" ifadesi kullanılıyor
- v2.3 tasarım yasakları kontrol edilmedi (emoji, gradient, fontWeight)

---

## v2.3 Özel Doğrulamalar

### Tasarım Yasakları Kontrol Listesi

```
❌ Emoji kontrolü: UI'da emoji yok (💪, 🔥, ⭐, vb.)
❌ Gradient kontrolü: LinearGradient veya gradient bg yok
❌ fontWeight kontrolü: max '700', 800/900 yok
❌ Brand renk kontrolü: sadece mavi ailesi (#2563EB, #60A5FA), mor/indigo yok
❌ Hardcoded hex kontrolü: bileşenlerde '#2563EB' gibi ham hex yok
❌ Terminoloji kontrolü: osymMode yok, focusMode var; survival yok, quick-scan var
```

### Terminoloji Doğrulama

```
✅ osymMode → focusMode
✅ ÖSYM Teması → Odak Modu
✅ Hayatta Kalma → Hızlı Tarama
✅ Hiperdüzeltme → Emin Ama Yanlış
✅ DANGER ZONE → Veri Yönetimi
✅ "Tebrikler!" metni → somut metin (net/yüzde)
```

---

## Verification Template

```markdown
## Verification Raporu

**Görev:** [Görev adı]
**Tarih:** [YYYY-MM-DD]
**Agent:** kpss-developer

### Sonuç: [✅ PASS / ❌ FAIL]

#### [FUNCTIONAL] - [✅/❌]
Kanıt: [Dosya:123 satır veya test çıktısı]
Test coverage: [yüzde veya "test yok"]

#### [SYNTAX] - [✅/❌]
Kanıt: `npx tsc --noEmit` çıktısı

#### [DATA] - [✅/❌]
Kanıt: Migration çıktısı veya query sonucu
Formül doğrulaması: [Net/ELO/SR hesabı]
dailyGoal: [70 mi?]
DAILY_GOAL_OPTIONS: [[40, 70, 100] mi?]

#### [NAV] - [✅/❌]
Kanıt: Route test sonucu
ROUTES.QUICK_SCAN: [var/yok]
ROUTES.SURVIVAL: [yok/kaldırıldı]

#### [UI] - [✅/❌]
Kanıt: Theme config veya screenshot
v2.3 kontrolleri:
- Sıfır emoji: [✅/❌]
- Sıfır gradient: [✅/❌]
- fontWeight max 700: [✅/❌]
- Brand rengi mavi: [✅/❌]
- focusMode: [✅/❌]

#### [PERF] - [✅/❌]
Kanıt: Performance trace veya observation

### Verilen Kararlar
- [Decision 1]
- [Decision 2]

### Bilinen Eksiklikler
- [Eksik 1] - TEDARİK: [Nasıl düzeltilecek]
```

---

## 7 Slash Commands Entegrasyonu

| Komut | Skill | Ana Prensip |
|-------|-------|-------------|
| `/test` | verification-before-completion | Tests are proof |
| `/verify` | verification-before-completion | Evidence required |
| `/ship` | shipping-and-launch | Faster is safer |

---

## Critical Rule

> ⚠️ **"Working ≠ Done"**
>
> Kod çalışıyor ≠ Görev tamamlandı
>
> Her verification kategorisi PASS olmalı.
> Bir kategoride FAIL = Görev bitmedi.
>
> 💡 **Test Pyramid:**
> - %80 Unit tests
> - %15 Integration tests
> - %5 E2E tests
>
> Sadece E2E test yetmez. Her seviyede test gerekir.

> 💡 **v2.3 Tasarım Yasakları:**
> - fontWeight max '700'
> - Sıfır emoji
> - Sıfır gradient
> - Brand rengi: sadece mavi
> - focusMode (osymMode değil)
> - Quick Scan (Survival değil)
> - CoverageScore (ELO değil)