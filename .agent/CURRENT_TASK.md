# CURRENT_TASK.md — KPSS Önlisans Projesi (v2.3)

## Proje Kimliği

- **Proje:** KPSS Önlisans Mobil Uygulaması
- **Versiyon:** v2.3
- **Plan dosyası:** user_input_files/KPSS-Onlisans-v2_3.txt
- **Toplam adım:** 34 (Step 0 dahil)
- **Mevcut durum:** Başlangıç

---

## Aktif Görev

### Mevcut Adım
Step 0/34 — Proje Kurulumu & Paket Yükleme

### Adım Detayı
create-expo-app (SDK 55), expo-router, expo-sqlite, async-storage, Plus Jakarta Sans font

### Durum
[ ] Planlandı
[ ] Devam Ediyor
[ ] Tamamlandı
[ ] Bloke

### Sonraki Adım
Step 1/34 — Foundation (Constants, Types, Theme, Routes)

---

## Proje Özeti

### Amaç
KPSS Önlisans sınavına hazırlanan adaylara:
- Soru çözümü ve tekrar yönetimi
- Spaced repetition ile etkili öğrenme
- Deneme sınavları ve istatistiksel geri bildirim

### Teknik Stack
- Expo (React Native) SDK 55
- TypeScript
- expo-sqlite (yerel veritabanı)
- expo-router (file-based routing)
- React Context + custom hooks
- Plus Jakarta Sans (fontWeight max '700')
- SemanticTokens (lightTokens/darkTokens/focusTokens)

### KPSS Dersleri
```
TURKISH (25) | MATH (25) | HISTORY (25)
GEOGRAPHY (20) | CITIZENSHIP (15) | CURRENT_EVENTS (15)
```

### Hedef Net
Varsayılan: 65 (kullanıcı 50-100 arası ayarlayabilir)

### Günlük Hedef (v2.3)
Seçenekler: [40, 70, 100] — Varsayılan: 70

---

## v2.3 Değişiklikleri

| Eski (v2.1/v2.2) | Yeni (v2.3) |
|-----------------|-------------|
| 33 adım | 34 adım (Step 0 dahil) |
| osymMode | focusMode |
| Hayatta Kalma | Hızlı Tarama (Quick Scan) |
| ELO (UI'da) | CoverageScore |
| dailyGoal default: 20 | dailyGoal default: 70 |
| Günlük hedef: [10, 20, 30] | Günlük hedef: [40, 70, 100] |
| Timer %26 sarı | Timer %50 sarı / %10 kırmızı |
| fontWeight 800/900 izinli | max '700' |
| Emoji izinli | Sıfır emoji |
| Gradient izinli | Yasak |

---

## Bloke Listesi

- [ ]

---

## Hatırlatmalar

### v2.3 Tasarım Yasakları — Zorunlu!
- ❌ fontWeight '800'/'900' — max '700'
- ❌ Emoji — UI'da sıfır emoji
- ❌ Gradient arka plan — solid renkler
- ❌ Mor/violet/indigo brand rengi — sadece mavi ailesi
- ❌ Ham hex bileşenlerde — semantic token kullan
- ❌ osymMode — focusMode kullan
- ❌ Survival Mode — Quick Scan kullan
- ❌ ELO UI'da göster — coverageScore göster

### LLM Zaafiyetleri — Dikkat!
1. Adım atlama eğilimi — TAKİP ET
2. "Çalışıyor" deyip geçme — TEST ET
3. Halüsinasyon — YAPMADIĞINI YAPTIM DEME
4. Kapsam sızması — GÖREV DIŞI YAPMA
5. v2.3 tasarım yasaklarını çiğnemek — YASAK

### Zorunlu Workflow
1. Her oturum → project-context-primer
2. Her görev → VERIFY kontrolleri (v2.3 dahil)
3. Her commit → code-review
4. Her adım → CURRENT_TASK.md güncelle