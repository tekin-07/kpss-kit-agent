# Bilgi Tabanı İndeksi

Bu dosya tüm kalıcı bilgi girişlerini listeler.
Her yeni giriş bu dosyaya eklenmelidir.

## Format
```
| Tarih | Tür | Konu (link) | Tek satır özet |
```

---

## 2026-05-25 — v2.3 Integration

| Tarih | Tür | Konu | Özet |
|-------|-----|------|------|
| 2026-05-25 | decision | v2.3-theme | SemanticTokens sistemi: lightTokens/darkTokens/focusTokens; withAlpha |
| 2026-05-25 | decision | v2.3-quickscan | Survival Mode tamamen kaldırıldı → Quick Scan (zamansız, baskısız) |
| 2026-05-25 | decision | v2.3-elo-removed | ELO UI'dan kaldırıldı → coverageScore gösteriliyor |
| 2026-05-25 | convention | v2.3-prohibitions | fontWeight 800/900, emoji, gradient, mor renk, ham hex YASAK |
| 2026-05-25 | convention | v2.3-terminology | osymMode→focusMode, Hayatta Kalma→Hızlı Tarama, Hiperdüzeltme→Emin Ama Yanlış |
| 2026-05-25 | convention | v2.3-dailygoal | Default 70, seçenekler [40,70,100] (eski: 20 ve [10,20,30]) |
| 2026-05-25 | convention | v2.3-navigation | { pathname, params } zorunlu; string birleştirme yasak |
| 2026-05-25 | convention | v2.3-timer | Eşikler: %50 sarı, %10 kırmızı+pulse (eski %26 yok) |
| 2026-05-25 | convention | v2.3-font | Plus Jakarta Sans, fontWeight max '700', 800/900 yasak |

---

## 2026-05-14 — Enforcement Infrastructure v2.1

| Tarih | Tür | Konu | Özet |
|-------|-----|------|------|
| 2026-05-14 | skill | supervisor | Supervisor pattern: LLM kontrolü ve iş akışı yönetimi |
| 2026-05-14 | convention | shipping-launch | Shipping and launch skill: Pre-launch checklist |
| 2026-05-14 | convention | verification | Verification skill: 6 aşamalı doğrulama (FUNCTIONAL, SYNTAX, DATA, NAV, UI, PERF) |
| 2026-05-14 | convention | collision-check | Knowledge base çakışma kontrolü kuralı |

---

## 2026-05-11 — Skill Expansion v2.0

| Tarih | Tür | Konu | Özet |
|-------|-----|------|------|
| 2026-05-11 | convention | 11-skills | 11 skill sistemi: brainstorming, prompt-enhancer, dependency-audit, incident-response, finishing, vb. |
| 2026-05-11 | convention | 4-rules | 4 kural sistemi: code-hygiene, code-quality, safety, performance |
| 2026-05-11 | gotcha | react-native-perf | FlatList keyExtractor ve getItemLayout performans optimizasyonu |
| 2026-05-11 | convention | mobile-design | Mobile design patterns: MFRI, Touch Target, Thumb Zone, Navigation |

---

## 2026-05-09 — Initial Setup

| Tarih | Tür | Konu | Özet |
|-------|-----|------|------|
| 2026-05-09 | decision | elo-system | ELO bazlı adaptif soru seçimi kararı (UI'da gösterilmez — coverageScore) |
| 2026-05-09 | gotcha | sqlite-transaction | withTransactionAsync rollback davranışı |
| 2026-05-09 | bug | timer-leak | Timer cleanup useEffect return ile yapılır |
| 2026-05-09 | convention | naming | Repository=PascalCase, hooks=camelCase |
| 2026-05-09 | convention | commits | feat(scope): description formatı |

---

## Kararlar (decision/)

- [decision/elo-system.md](decision/elo-system.md) — ELO bazlı soru seçimi (UI'da değil, dahili)
- [decision/v2.3-theme.md](decision/v2.3-theme.md) — SemanticTokens sistemi
- [decision/v2.3-quickscan.md](decision/v2.3-quickscan.md) — Quick Scan (Survival kaldırıldı)
- [decision/v2.3-elo-removed.md](decision/v2.3-elo-removed.md) — ELO → CoverageScore

## Tuzaklar (gotcha/)

- [gotcha/sqlite-transaction.md](gotcha/sqlite-transaction.md) — SQLite transaction rollback
- [gotcha/react-native-perf.md](gotcha/react-native-perf.md) — FlatList optimizasyonu

## Hatalar (bug/)

- [bug/timer-leak.md](bug/timer-leak.md) — Timer bellek sızıntısı

## Kurallar (convention/)

- [convention/naming.md](convention/naming.md) — Dosya ve değişken adlandırma
- [convention/mobile-design.md](convention/mobile-design.md) — Mobil tasarım pattern'leri
- [convention/v2.3-prohibitions.md](convention/v2.3-prohibitions.md) — v2.3 tasarım yasakları
- [convention/v2.3-terminology.md](convention/v2.3-terminology.md) — v2.3 terminoloji değişiklikleri

---

## Bilgi Ekleme Kuralları

1. Yeni dosya oluştur → ilgili kategorize ekle
2. Bu INDEX.md'ye satır ekle
3. Tarih sırasına göre düzenle (yeniler üstte)
4. Tür kısaltmaları: decision, bug, gotcha, convention, research

---

## v2.3 Özet

| Özellik | v2.1/v2.2 | v2.3 |
|---------|-----------|------|
| Adım sayısı | 33 | 34 (Step 0 dahil) |
| Tema | light/dark/osym | light/dark/focus |
| Mod | osymMode | focusMode |
| Mode özelliği | Hayatta Kalma | Hızlı Tarama (Quick Scan) |
| Skor | ELO (UI'da) | CoverageScore |
| dailyGoal | 20 | 70 |
| Hedef seçenekleri | [10, 20, 30] | [40, 70, 100] |
| Timer | %26 sarı | %50 sarı / %10 kırmızı |
| fontWeight | belirsiz | max '700' |
| Emoji | izinli | Sıfır emoji |
| Gradient | izinli | Yasak |
| Brand renk | mor/indigo | Sadece mavi ailesi |