# KPSS Proje Bağlamı ve Paylaşılan Dil

**Oluşturulma:** 2026-05-10
**Son Güncelleme:** 2026-05-25 (v2.3)
**Kaynak:** agent-skills + mattpocock/skills adaptasyonu

---

## 🏗️ Mimari Terimler

| Terim | Tanım | Örnek |
|-------|-------|-------|
| **Repository** | Veri erişim katmanı, veritabanı işlemleri | `ExamRepository`, `QuestionRepository` |
| **Service** | İş mantığı katmanı | `ExamService`, `ProgressService` |
| **Hook** | React state/effect soyutlaması | `useExam`, `useTimer` |
| **Screen** | expo-router sayfa dosyası | `app/exam/[id].tsx` |
| **Component** | UI bileşeni | `QuestionCard`, `TimerDisplay` |

---

## 🎨 Tema Sistemi (v2.3)

### ThemeMode Tipleri

```typescript
type ThemeMode = 'light' | 'dark' | 'focus';
```

### Token Yapısı

| Token Seti | Kullanım | Önemli |
|-----------|----------|--------|
| `lightTokens` | Açık mod | `brand: '#2563EB'` |
| `darkTokens` | Karanlık mod | `brand: '#60A5FA'` (blue-400, asla indigo) |
| `focusTokens` | Odak modu | `bg: '#FAFAFA'`, `textPrimary: '#171717'` |

### withAlpha Yardımcısı

```typescript
// Kullanım:
withAlpha(tokens.ok, '10')    // yeşil-%10
withAlpha(tokens.fail, '40')  // kırmızı-%40
withAlpha(tokens.brand, '25') // mavi-%25

// YASAK:
// withAlpha(purpleHex, '15') → mor asla kullanılmaz
```

### v2.3 Tasarım Yasakları (KURAL — İstisna Yok)

| Yasak | Doğru Alternatif |
|-------|-----------------|
| `fontWeight: '800'` veya `'900'` | max `'700'` |
| Mor/violet/indigo brand rengi | Mavi ailesi (`#2563EB` / `#60A5FA`) |
| Ham hex bileşende (`color: '#2563EB'`) | `colors.brand` (useTheme token) |
| Gradient arka plan | Solid renkler |
| UI'da emoji | Metin veya vector icon |
| `elevation: 3` veya üstü | max `elevation: 2` |
| `osymMode` | `focusMode` |
| Survival mode referansı | Hızlı Tarama / Quick Scan |
| ELO UI'da gösterme | CoverageScore göster |

---

## ✍️ Tipografi (Plus Jakarta Sans)

```typescript
const fontFamily = 'PlusJakartaSans_400Regular'; // veya ağırlığa göre variant
// UYARI: fontWeight '800'/'900' useFonts'a yüklenmez — kasıtlı

// Scale:
// displayXl → 48px/700, displayLg → 36px/700, displayMd → 30px/700
// headingXl → 22px/700, headingLg → 18px/700, headingMd → 16px/700
// headingSm → 14px/600
// bodyLg → 16px/400, bodyMd → 15px/400, bodySm → 14px/400
// labelLg → 14px/600, labelMd → 13px/600, labelSm → 12px/500
// captionLg/Md/Sm → 400 ağırlık
// monoLg/Md/Sm → tabular-nums, 700
// questionText → 16px/500 (soru metni için özel)
```

---

## 🗺️ Navigasyon Kuralı (v2.3 — Zorunlu)

```typescript
// YANLIŞ:
router.push(ROUTES.QUESTION_DETAIL + id)

// DOĞRU:
router.push({ pathname: '/question/[id]', params: { id: questionId } })

// Parametre okuma (tüm detay ekranlarında):
const params = useLocalSearchParams<{ id: string }>();
const rawId = Array.isArray(params.id) ? params.id[0] : params.id;
const entityId = parseInt(rawId, 10);
if (isNaN(entityId)) return <ErrorState message="Geçersiz ID" />;
```

---

## 📍 Rotalar (v2.3)

| Rota Sabiti | Değer |
|------------|-------|
| `ROUTES.QUICK_SCAN` | `'/quick-scan'` |
| `ROUTES.SURVIVAL` | **YOK — kaldırıldı** |
| `ROUTES.ANXIETY` | `'/anxiety'` |
| `ROUTES.MISTAKES` | `'/mistakes'` |
| `ROUTES.CURRENT_EVENTS` | `'/current-events'` |

> `survival/index.tsx` → **silinmiş**, `quick-scan/index.tsx` kullanılır.

---

## 🎯 Günlük Hedef Seçenekleri (v2.3)

| Seçenek | Etiket |
|---------|--------|
| 40 | Hafif |
| **70** | **Normal (varsayılan)** |
| 100 | Yoğun |

- Default: `70` (eski: `20` — artık geçersiz)
- Onboarding'de kullanıcı seçer
- Özel: minimum `20`, maksimum `500`

---

## 📊 Veritabanı Şeması

### Tablo İsimleri

| Tablo | Açıklama |
|-------|----------|
| `MockExam` | Simülasyon sınavları |
| `MockExamQuestion` | Sınav-soru ilişkisi |
| `Question` | Soru bankası |
| `UserProgress` | Kullanıcı ilerleme takibi |
| `SpacedRepetition` | Tekrar aralıkları |
| `MistakeEntry` | Hata kayıtları (v2.2+) |
| `AnxietyLog` | Kaygı günlüğü (v2.2+) |
| `UserTrapProfile` | Tuzak profili (v2.2+) |

### Alan İsimleri

| Alan | Tip | Açıklama |
|------|-----|----------|
| `eloScore` | REAL | Adaptif zorluk skoru (başlangıç: 1200) |
| `correctCount` | INTEGER | Doğru cevap sayısı |
| `wrongCount` | INTEGER | Yanlış cevap sayısı |
| `nextReviewDate` | TEXT | ISO date, tekrar zamanı |
| `difficulty` | TEXT | EASY/MEDIUM/HARD |
| `focusMode` | INTEGER | Odak modu (0/1, eski: osymMode) |
| `dailyGoal` | INTEGER | Günlük hedef (default: 70) |

---

## 🎯 Net Hesaplama

```
Net = Doğru - (Yanlış × 0.25)
```

### Net Eşik Değerleri

| Net | Durum | Renk |
|-----|-------|------|
| < 50 | Zayıf | Kırmızı |
| 50-65 | Orta | Sarı |
| 65-80 | İyi | Yeşil |
| > 80 | Mükemmel | Mavi |

---

## 📅 Spaced Repetition Aralıkları

| Sonuç | Aralık | Kullanım |
|-------|--------|----------|
| Doğru | 7 gün | EASY soru |
| Zor | 3 gün | MEDIUM soru |
| Yanlış | 1 gün | HARD soru |

---

## 📚 Ders Kategorileri

```typescript
enum Subject {
  TURKISH = 'TURKISH'        // 25 soru
  MATH = 'MATH'              // 25 soru
  HISTORY = 'HISTORY'        // 25 soru
  GEOGRAPHY = 'GEOGRAPHY'   // 20 soru
  CITIZENSHIP = 'CITIZENSHIP'// 15 soru
  CURRENT_EVENTS = 'CURRENT_EVENTS' // 15 soru
}
```

---

## 🔄 ELO Sistemi (Sadece İç Mantık — UI'da gösterilmez)

### Başlangıç
```
Kullanıcı ELO: 1200 (soru seçimi için kullanılır, kullanıcıya gösterilmez)
```

### ELO-Zorluk Eşleme
```
ELO < 1100 → EASY sorular
ELO 1100-1300 → MEDIUM sorular
ELO > 1300 → HARD sorular
```

### UI'da Kullanıcıya Gösterilen
```
ELO yerine `coverageScore` gösterilir — kapsama yüzdesi (%)
`useStats()` → `{ coverageScore, dailyActivity }` döner
```

---

## ⏱️ Zamanlama

| Sınav Tipi | Süre | Soru Sayısı |
|------------|------|-------------|
| Tam Sınav | 130 dakika | 120 |
| Mini Sınav | 40 dakika | 30 |

### Timer Renk Eşikleri

| Eşik | Durum | Renk |
|------|-------|------|
| > %50 | Normal | Yeşil |
| ≤ %50 | Caution | Sarı |
| ≤ %10 | Urgent | Kırmızı + pulse |

---

## 🚨 Kritik Komutlar (Onay Gerekli)

```typescript
const DANGEROUS_COMMANDS = [
  'DROP TABLE',
  'DELETE FROM',
  'rm -rf',
  'DROP DATABASE',
  '--format=wasm',
  'expo prebuild --clean'
];
```

---

## 📋 34 Adımlı Plan Kısaltmaları

| Kısaltma | Açıklama |
|----------|----------|
| [VERIFY] | Doğrulama kontrolü |
| [SKIP] | Atlama durumu |
| [BLOCK] | Bloke durumu |
| Net | Net hesaplaması |
| SR | Spaced Repetition |

---

## 🔧 Slot ve Pattern Tanımları

| Pattern | Açıklama |
|---------|----------|
| `SLOT` | Doldurulacak değer |
| `[optional]` | İsteğe bağlı |
| `verifiable_unit` | Test edilebilir iş birimi |

---

## Önemli Terminoloji Değişiklikleri (v2.3)

| Eski | Yeni |
|------|------|
| osymMode | focusMode |
| ÖSYM Teması | Odak Modu |
| Hayatta Kalma | Hızlı Tarama |
| Survival Mode | Quick Scan |
| Hiperdüzeltme | Emin Ama Yanlış |
| DANGER ZONE | Veri Yönetimi |
| streak / fire | ActivityHeatmap |
| ELO (UI) | CoverageScore |
| dailyGoal: 20 | dailyGoal: 70 |
| [10, 20, 30] | [40, 70, 100] |

---

## 🎨 UI Bileşenleri

| Bileşen | Dosya | Açıklama |
|---------|-------|----------|
| QuestionCard | `components/` | Soru kartı |
| TimerDisplay | `components/` | Kronometre |
| ProgressChart | `components/` | İlerleme grafiği |
| AnswerOption | `components/` | Cevap seçeneği |
| ActivityHeatmap | `components/` | 28 gün aktivite (mavi tonlar) |
| MiniLineChart | `components/` | Y-ekseni sıfırdan başlar |
| ErrorBoundary | `components/` | Global hata yakalama |
| Skeleton | `components/` | Yükleme animasyonu |