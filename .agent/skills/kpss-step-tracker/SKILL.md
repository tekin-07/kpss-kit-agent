# KPSS Step Tracker - 34 Adımlı Plan Takibi (v2.3)

**name:** kpss-step-tracker
**description:** KPSS Önlisans v2.3 projesinin 34 adımlı planını (Step 0 dahil) takip eder. Her adım sırayla tamamlanmalı ve [VERIFY] kontrolleri yapılmalıdır. LLM atlama koruması sağlar.
**use-when:** Yeni görev başlatıldığında, proje üzerinde çalışmaya başlandığında, adım atlama şüphesi olduğunda, "/plan" veya "/step" komutuyla

---

## Overview

Bu skill, KPSS Önlisans v2.3 projesinin 34 adımlı planını (Step 0 dahil) takip eder ve LLM'in adım atlamasını önler. Her adım tamamlanmadan bir sonraki adıma geçilemez.

Matt Pocock'un "small, atomic, verifiable" prensibini uygular: Her görev küçük, bağımsız ve doğrulanabilir olmalı.

## When to Use

- Yeni oturum başlatıldığında
- Görev devam ettirildiğinde
- "Hangi adımdayız?" sorulduğunda
- Bir adımın tamamlandığı iddia edildiğinde
- Her `/plan`, `/step`, `/progress` komutuyla

## Process

### Adım Takip Prosedürü

```
1. CURRENT_TASK.md oku → Mevcut adımı belirle
2. CONTEXT.md oku → Paylaşılan dil ve formüller
3. [VERIFY] kontrol listesi oku
4. Adımı tamamla
5. [VERIFY] tüm maddeleri geçti mi?
   - Evet → Sonraki adıma geç, CURRENT_TASK.md güncelle
   - Hayır → Düzelt, tekrar kontrol et
6. Bilgi tabanına kaydet (varsa öğrenme)
```

### 34 Adım Listesi (v2.3)

| Part | Adımlar | İçerik |
|------|---------|--------|
| 0 | 00 | Proje kurulumu, paket yükleme |
| 1 | 01-05 | Tema/token, DB şeması, seed, repository, hooks |
| 2 | 06-10 | Layout/onboarding, Ana Sayfa, Soru listesi/detay, Konular |
| 3 | 11-15 | Tekrar, İstatistik, Exam data/UI/sonuç |
| 4 | 16-20 | Polish, Türkçe, v2.2 schema/repo, Olumsuz kök |
| 5 | 21-24 | Notlar, Haptic+Odak, Zaman analizi, Bildirimler |
| 6 | 25-33 | Sarmal tekrar, Hata albümü, Exam sim, Hızlı Tarama, Güncel, Tuzak, Mind map, Audit, Gezi |

### Adım Detay Formatı

```markdown
## Step XX: [Başlık]

### [VERIFY] Kontrolleri
- [ ] Checklist item 1
- [ ] Checklist item 2

### Çıktılar
- Dosya/Modül 1
- Dosya/Modül 2

### Bloke Edici
- Hangi adımlar tamamlanmış olmalı

### Bağımlılıklar
- Bu adım hangi diğer adımlara bağlı
```

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Bu adımı atlıyorum, çok basit" | Basit adımlar genellikle kritik temeli oluşturur. Atlanırsa sonraki adımlar başarısız olur. |
| "Zaten yapmıştım, tekrar yapmama gerek yok" | Proof gerekir. Doğrulama olmadan yapılmamış sayılır. |
| "Sonra bakarım, şimdi önemli olanı yapayım" | KPSS kuralları: Adım atlamak YASAK. Her adım sırayla tamamlanır. |
| "Testler geçiyor, yeterli" | "Çalışıyor" ≠ "Bitti". Verification gerekir. |
| "Chuck Test'e güveniyorum, yeterli" | Test Pyramid: 80% unit, 15% integration, 5% e2e — sadece test yetmez. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda adım atlanıyor olabilir:**

- Bir sonraki adımın içeriği hakkında konuşuluyor
- "Şimdi X yapacağım" deniliyor ama X mevcut adım değil
- Verification olmadan "tamamlandı" deniliyor
- Önceki adımın çıktıları mevcut değil
- CURRENT_TASK.md güncellenmeden ilerleniyor
- Bağımlılıklar kontrol edilmeden devam ediliyor
- Bloke durumu görmezden geliniyor

---

## Verification (Kanıt Gereksinimleri)

Her adım tamamlandığında:

1. **Dosya çıktıları mevcut mu?** → `ls` ile kontrol et
2. **[VERIFY] listesi tamamlandı mı?** → Her madde işaretli olmalı
3. **Tip hatası var mı?** → Derleme kontrolü yap (`npx tsc --noEmit`)
4. **CURRENT_TASK.md güncellendi mi?** → Son adım kaydedilmeli
5. **Bilgi tabanı güncellendi mi?** → Varsa öğrenme kaydedilmeli
6. **Bağımlılıklar karşılandı mı?** → Bloke kontrolü

### Kanıt Formatı

```
✓ Step 01 tamamlandı kanıtı:
  - src/database/schema.ts oluşturuldu
  - src/database/migrations/ oluşturuldu
  - TypeScript derleme: Hata yok
  - CURRENT_TASK.md: Step 01 → Step 02
  - Dependency check: Tüm bağımlılıklar karşılandı
```

---

## 7 Slash Commands Entegrasyonu

| Komut | Skill | Ana Prensip |
|-------|-------|-------------|
| `/plan` | writing-plans | Small, atomic tasks |
| `/build` | incremental-implementation | One slice at a time |
| `/test` | verification-before-completion | Tests are proof |

---

## Step Enforcement Kuralları

1. **Asla atlama** — Her adım sırayla, bloke varsa bekle
2. **Kanıt zorunlu** — Tamamlanma ancak doğrulama ile
3. **Hata = dur** — Bir adım hatası sonraki adıma geçişi engeller
4. **Belgeleme zorunlu** — Her adım sonunda bilgi tabanı güncelle
5. **Değişiklik boyutu** — ~100 satır max, büyükse böl

---

## PART 0-6 Detaylı Adımlar (v2.3)

### PART 0: Proje Kurulumu (Step 00)

```
STEP 00: Proje Kurulumu & Paket Yükleme
├── create-expo-app (SDK 55, blank-typescript template)
├── Paketler: expo-router, expo-sqlite, async-storage
├── Paketler: @expo/vector-icons, safe-area, status-bar, splash
├── Paketler: @expo-google-fonts/plus-jakarta-sans, expo-font
├── Paketler: @react-native-community/slider, expo-haptics
├── Paketler: expo-notifications, react-native-svg
├── app.json: version 2.3.0, scheme 'kpss', sdkVersion '55.0.0'
└── [VERIFY]: npx expo-doctor sıfır hata
```

### PART 1: Temel Yapı (Steps 01-05)

```
STEP 01: Foundation — Constants, Types, Theme, Routes
├── src/theme/tokens.ts — SemanticTokens (lightTokens, darkTokens, focusTokens)
├── withAlpha() yardımcısı
├── src/theme/typography.ts — Plus Jakarta Sans scale (max fontWeight '700')
├── src/theme/spacing.ts — 4px grid
├── src/constants/subjects.ts — 6 ders, SUBJECT_CHIP_COLORS (renk körü güvenli)
├── src/constants/routes.ts — ROUTES sabitleri (QUICK_SCAN var, SURVIVAL yok)
├── src/theme/index.tsx — ThemeProvider + useTheme (setMode için)
└── [VERIFY]: ROUTES.QUICK_SCAN mevcut, ROUTES.SURVIVAL yok; sıfır emoji

STEP 02: Veritabanı Şeması + Migrations + DatabaseProvider
├── initializeDatabase() — tüm tablolar (v2.2 tabloları dahil)
├── runMigrations() — v2 → focusMode sütunu (osymMode değil), dailyGoal:70
├── v2.2 tabloları: MistakeEntry, AnxietyLog, UserTrapProfile, ChangedAnswer
└── [VERIFY]: user_version=2, focusMode sütunu var (osymMode yok), dailyGoal default 70

STEP 03: Data Structure + Index Files + Seed Logic
├── src/data/ — soru JSON dosyaları (OSYM, YARGI, PEGEM kaynaklı)
├── src/database/seed.ts — dailyGoal: 70 (default)
└── [VERIFY]: seed çalışıyor, dailyGoal=70

STEP 04: Repository Katmanı
├── QuestionRepository — getByFiltersWithProgress (tek JOIN query)
├── ProgressRepository, ExamRepository, SpacedRepetitionRepository
├── ELO getter'ları UI'dan gizlendi, coverageScore hesabı eklendi
└── [VERIFY]: tsc --noEmit sıfır hata; getByColorTag, getRandomBySubjectSpreadFiltered çalışıyor

STEP 05: Hooks & Context
├── useDatabase, useSettings (focusMode, dailyGoal: 70)
├── useStats — coverageScore + dailyActivity döner (ELO değil)
├── useQuestions — interleaveWarning + checkInterleaving
└── [VERIFY]: useSettings.focusMode okunuyor; useStats.coverageScore mevcut
```

### PART 2: Ana Ekranlar (Steps 06-10)

```
STEP 06: App Layout + Onboarding + Navigation
├── app/_layout.tsx — PlusJakartaSans yükleme, ErrorBoundary, ThemeProvider
├── app/onboarding/ — 3 adım: karşılama, ders seçimi, günlük hedef (40/70/100)
├── app/(tabs)/_layout.tsx — 5 sekme, emoji yok
└── [VERIFY]: fontWeight 800/900 useFonts'a yüklenmemiş; onboarding 40/70/100 seçenekleri

STEP 07: Ana Sayfa (Home Screen)
├── app/(tabs)/index.tsx
├── Solid beyaz arka plan — gradient yok
├── "Çalışma Paneli" — emoji yok, AI kart yok
├── ActivityHeatmap (streak/fire emoji yok, 28 gün, mavi tonlar)
├── StudyRoadmapWidget, EmptyState (yeni kullanıcı)
└── [VERIFY]: gradient yok, emoji yok, ActivityHeatmap 28 gün mavi

STEP 08: Soru Çöz — Components + List Screen
├── app/(tabs)/practice.tsx
├── "Hızlı Tarama" entry noktası en üstte
├── SkeletonList yükleme durumu, platform-native picker
├── QuestionCard: status tint (border-left yok), source badge emoji yok
└── [VERIFY]: Hızlı Tarama butonu görünüyor; SkeletonList çalışıyor

STEP 09: Soru Detayı — 3-Layer Solution Panel
├── app/question/[id].tsx
├── SolutionPanel: doğru → subtle text link, yanlış → prominent mavi kart
├── withAlpha tüm renklerde kullanılıyor
├── NegativeStemWarning, ConfidenceSelector, NoteEditor, SimilarQuestions
└── [VERIFY]: doğru/yanlış panel farkı çalışıyor; hardcoded hex yok

STEP 10: Konular Tab + Konu Detayı
├── app/(tabs)/topics.tsx — Bento grid 4 satır
├── SubjectCard tam yazıldı — asimetrik flex oranları
├── FlashCard 3 buton: Eminim / Emin Değilim / Bilmiyorum
├── Kart yüksekliği: Math.min(140, screenH*0.22)
└── [VERIFY]: Bento grid 4 satır; FlashCard 3 buton; kart taşma yok
```

### PART 3: Sınav ve Tekrarlar (Steps 11-15)

```
STEP 11: Tekrar Ekranı + Eşleştirme Oyunu
├── app/(tabs)/review.tsx — nextReviewAt sıralı, EmptyState "Bugünlük tamamdır"
├── app/matching/ — yanlış seçimde kırmızı flash yok → nötr iptal + light haptic
└── [VERIFY]: kırmızı flash yok; EmptyState çalışıyor

STEP 12: İstatistik + Ayarlar Sheet + Hedef Modal
├── app/(tabs)/stats.tsx — CoverageScore (ELO değil), ActivityHeatmap
├── GoalModal: slider + stepper, [40, 70, 100] seçenekleri
├── "Odak Modu" toggle (ÖSYM teması değil)
├── "Veri Yönetimi" (DANGER ZONE değil), handleReset: await → onClose sonra
└── [VERIFY]: "Odak Modu" görünüyor; "DANGER ZONE" yok; CoverageScore gösteriliyor

STEP 13: Exam Data Layer
├── ExamRepository, MockExam, MockExamQuestion
├── focusMode (osymMode yerine) kullanılıyor
└── [VERIFY]: createExam withTransactionAsync; focusMode referansı doğru

STEP 14: Exam UI — Setup + Active Exam
├── app/exam/setup.tsx, app/exam/active.tsx
├── Timer: %50 sarı / %10 kırmızı+pulse (eski %26 eşiği yok)
├── "Bitir" butonu: outlined, height 48dp (destructive değil)
├── "Sınavı Bitir" dialog: plain stil (destructive değil)
├── Kırmızı overlay yok, heavy haptic (10s'de bir) yok
├── triggerSelect() sadece — triggerError() exam'da kullanılmaz
└── [VERIFY]: %50/%10 eşikleri; "Bitir" outlined; kırmızı overlay yok

STEP 15: Exam Result + History + Detail
├── app/exam/result/[id].tsx — gradient yok, "Tebrikler!" yok
├── Delta: yalnızca aynı tip sınavla karşılaştırma
├── MiniLineChart Y ekseni sıfırdan başlıyor
└── [VERIFY]: gradient yok; "Tebrikler!" yok; delta aynı-tip kontrolü
```

### PART 4: Polish ve v2.2 Katmanı (Steps 16-20)

```
STEP 16: Final Polish + Error Fixes (v2.1)
├── Tüm TypeScript hataları giderilir
├── Tüm İngilizce string → Türkçe (Cancel→İptal, OK→Tamam, vb.)
├── Her ekranda loading + EmptyState kontrolü
├── focusMode persisted (osymMode değil)
└── [VERIFY]: sıfır TS hatası; DAILY_GOAL_OPTIONS=[40,70,100]; dailyGoal default 70

STEP 17: Turkish Language + Final Walkthrough
├── Tüm ekranlarda Türkçe string denetimi
├── Yeni özellik yok — sadece test ve doğrulama
└── [VERIFY]: sıfır emoji; sıfır gradient; fontWeight max 700; sıfır hardcoded hex

STEP 18: v2.2 Schema Migration
├── Tüm değişiklikler zaten Step 02'de uygulandı
├── focusMode sütunu (osymMode değil), dailyGoal migration 20→70
└── [VERIFY]: user_version=2; focusMode sütunu var; dailyGoal 70

STEP 19: Repository Layer v2.2
├── Tüm değişiklikler zaten Step 04'te uygulandı
└── [VERIFY]: getByColorTag, updateWithColorTag çalışıyor

STEP 20: Olumsuz Kök + Benzer Sorular + Odak Modu
├── Tüm değişiklikler zaten Step 09'da uygulandı
└── [VERIFY]: NegativeStemWarning 2.5s; SimilarQuestions reveal sonrası
```

### PART 5: İleri Özellikler (Steps 21-24)

```
STEP 21: Notlar + Renk Etiketleme + Güven Ölçer
├── Tüm değişiklikler zaten Step 09'da uygulandı
└── [VERIFY]: NoteEditor çalışıyor; ConfidenceSelector yanıt öncesi görünüyor

STEP 22: Haptic Feedback + Focus Mode Theme
├── triggerSelect() exam'da kullanılıyor
├── focusTokens aktif: bg #FAFAFA, textPrimary #171717
├── Odak modunda subject chips: FOCUS_SUBJECT_COLORS (nötr gri)
└── [VERIFY]: Odak modu kayıtlı (AsyncStorage); mod geçişleri çalışıyor

STEP 23: Time Analysis + Blank Courage + Source Perf + Interleaving
├── app/(tabs)/stats.tsx genişletildi
├── useStats → interleaveWarning, checkInterleaving
└── [VERIFY]: TrapProfileCard totalEncountered≥3 koşulunda görünüyor

STEP 24: Smart Notifications + Anxiety Management
├── app/anxiety/index.tsx
├── AnxietyBreathingTimer: tamamlanma ekranı (auto-close değil)
├── Reduced motion: text-only nefes göstergesi
└── [VERIFY]: tamamlanma ekranı çalışıyor; reduced motion text-only
```

### PART 6: Ek Özellikler (Steps 25-33)

```
STEP 25: Sarmal Tekrar + Interleaving
├── ProgressRepository spaced repetition güncellemeleri
└── [VERIFY]: SR aralıkları doğru — Doğru:7gün, Zor:3gün, Yanlış:1gün

STEP 26: Hata Albümü + Smart Error Album
├── app/mistakes/index.tsx
├── "Emin Ama Yanlış" başlığı (Hiperdüzeltme değil)
├── Stat kutusu: "Emin Ama Yanlış" etiketi
└── [VERIFY]: "Hiperdüzeltme" metni hiçbir yerde yok

STEP 27: Advanced Exam Simulation
└── [VERIFY]: Tüm exam tiplerine uygun simülasyon çalışıyor

STEP 28: Hayatta Kalma → Hızlı Tarama (KRITIK v2.3)
├── app/survival/ → tamamen SİLİNDİ (tüm dosyalar kaldırıldı)
├── useSurvivalMode.ts → tamamen SİLİNDİ
├── ROUTES.SURVIVAL → tamamen SİLİNDİ
├── app/quick-scan/index.tsx → YENİ (zamansız, baskısız, anında geri bildirim)
├── Yanlış → anında çözüm, Doğru → çözüm gösterilmez
├── 10 soru → "Oturumu Tamamla" → tamamlama ekranı
└── [VERIFY]: "Hayatta Kalma Modu" butonu yok; "Hızlı Tarama" butonu var

STEP 29: Current Events Module
├── app/current-events/index.tsx
└── [VERIFY]: CURRENT_EVENTS konusu → doğru navigasyon

STEP 30: Trap Analysis System
├── TrapWarningBadge, TrapProfileCard — veri yoksa null döner
└── [VERIFY]: Stats ekranında TrapProfileCard totalEncountered≥3 ile görünüyor

STEP 31: Topic Mind Maps
├── react-native-svg (Step 00'da yüklendi)
├── MindMapView SVG bileşeni
└── [VERIFY]: mind_map block tipi render ediyor; dark mode SVG bg=surfaceAlt

STEP 32: v2.2 Final Polish + Audit
├── app/_layout.tsx — TÜM rotalar konsolide (quick-scan/index kayıtlı, survival YOK)
├── _layout.tsx fontWeight 800/900 useFonts'a yüklenmemiş
└── [VERIFY]: Tam liste — 44+ madde (bkz. v2.3 Step 32 [VERIFY] bloğu)

STEP 33: v2.3 Tam Uygulama Gezisi
├── 3 görev: Yeni özellik testi, regresyon testi, v2.3 sürüm raporu
└── [VERIFY]: Tüm v2.3 değişiklikleri doğrulandı; sıfır emoji; sıfır gradient
```