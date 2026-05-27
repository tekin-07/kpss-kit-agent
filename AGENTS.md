# KPSS Önlisans Agent Kit — Ana Yönerge Dosyası

**Bu dosya her oturumda otomatik okunur — asla atlanmaz.**

---

## ZORUNLU İLK ADIM

Her yeni oturumda **önce** `.agent/skills/project-context-primer/SKILL.md` dosyasını oku ve uygula. Bu adım atlanamaz.

---

## PROJE RUHU VE KİMLİK

**Proje Adı:** KPSS Önlisans Mobil Uygulaması
**Tip:** React Native / Expo tabanlı eğitim uygulaması
**Amaç:** KPSS Önlisans sınavına hazırlanan adaylara soru çözümü, tekrar yönetimi, deneme sınavları ve istatistiksel geri bildirim sağlamak

### Teknik Kimlik
- **Framework:** Expo (React Native)
- **Dil:** TypeScript
- **Veritabanı:** expo-sqlite (yerel SQLite)
- **Durum Yönetimi:** React Context + custom hooks
- **Navigasyon:** expo-router (file-based routing)
- **Tema:** Custom theme system (light/dark/focus mode — SemanticTokens)
- **Animasyon:** React Native Animated API
- **Font:** Plus Jakarta Sans (fontWeight max '700' — 800/900 yasak)

### KPSS Dersleri (6 Ana Konu Alanı)
```
TURKISH        → Türkçe (25 soru)
MATH           → Matematik (25 soru)
HISTORY        → Tarih (25 soru)
GEOGRAPHY      → Coğrafya (20 soru)
CITIZENSHIP    → Vatandaşlık (15 soru)
CURRENT_EVENTS → Güncel Bilgiler (15 soru)
```

### Kritik KPSS Kuralları
- **Yanlış ceza formülü:** Net = Doğru - (Yanlış × 0.25)
- **Sınav süresi:** Tam sınav 130 dakika (120 soru), Mini sınav 40 dakika (30 soru)
- **Ara verme (spaced repetition):** Doğru = 7 gün, Zor = 3 gün, Yanlış = 1 gün
- **Hedef net:** Varsayılan 65 net (kullanıcı ayarlayabilir, 50-100 arası)
- **Günlük hedef seçenekleri:** `[40, 70, 100]`, varsayılan `70`
- **Timer eşikleri:** `%50` sarı (caution), `%10` kırmızı+pulse (urgent)

---

## GELİŞİM HAYAT DÖNGÜSÜ (Development Lifecycle)

```
DEFINE → PLAN → BUILD → VERIFY → REVIEW → SHIP
 Idea  → Spec  → Code  → Test  →  QA   → Go Live
```

Bu döngü **zorunludur** — her görev bu aşamalardan geçer. Atlamak YASAK.

---

## 13 SLASH COMMANDS

KPSS projesinde kullanılan slash komutları:

| Komut | Aşama | Skill | Ana Prensip |
|-------|-------|-------|-------------|
| `/start` | Define | project-context-primer | Bağlamı yükle |
| `/plan` | Plan | writing-plans | Small, atomic tasks |
| `/build` | Build | incremental-implementation | One slice at a time |
| `/test` | Verify | verification-before-completion | Tests are proof |
| `/review` | Review | code-review | Improve code health |
| `/verify` | Verify | verification-before-completion | Evidence required |
| `/ship` | Ship | shipping-and-launch | Faster is safer |
| `/brainstorm` | Define | brainstorming | Sokratik fikir geliştirme |
| `/enhance` | Plan | prompt-enhancer | İsteği netleştir |
| `/audit` | Build | dependency-audit | Güvenlik taraması |
| `/incident` | Verify | incident-response | Hata müdahalesi |
| `/finish` | Ship | finishing-development-branch | Branch'i bitir |
| `/supervise` | Orchestrate | supervisor | LLM kontrolü ve koordinasyon |

---

## KRITIK KURALLAR — LLM AÇIKLARINI KAPATMA

### 🚨 KURAL 1: Halüsinasyon Önleme
```
ASLA "yaptım" DEME — YAPMADIKLARINI YAPMAYI BITIRMEDIĞIN SÜRECE
Her görev bitiminde VERIFY bölümünü oku ve TÜM kontrolleri yap.
Test geçmedi = iş bitmedi. "Çalışıyor" ≠ "Tamamlandı"
```

### 🚨 KURAL 2: Kapsam Sızmasını Önleme
```
Görev tanımı dışına çıkma.
Ekran kaydırma, yeni özellik ekleme, mimari değişikliği YAPMA.
Plan dışında bir şey fark edersen → kullanıcıya SOR, onay AL.
```

### 🚨 KURAL 3: Spagetti Kod Önleme
```
3+ yerde tekrar eden kod → extract et (repository, utils, constants)
Ama soyutlama öncesi sor: "3+ yerde kullanılacak mı? 6 ay sonra anlaşılır mı?"
Hayır = bırak, kod tekrarı kabul edilebilir.
```

### 🚨 KURAL 4: Doğrulama Zinciri
```
Her adımda [VERIFY] bölümünü oku.
Orada yazılan her kontrolü YAP ve SONUCU raporla.
Eksik olanı BUL ve DÜZELT, sonra devam et.
```

### 🚨 KURAL 5: Güvenlik Kritik Komutlar
```
Aşağıdaki komutlar için ONAY AL:
- DROP, DELETE, TRUNCATE (veritabanı)
- rm -rf (dosya silme)
- git push --force (ana branch)
- npm install --force / --legacy-peer-deps
```

### 🚨 KURAL 6: Prompt Disiplini
```
34 adımlı planın (Step 0 dahil) hangi adımındasın bil ve takip et.
Planın dışına çıkma, atlayarak ilerleme.
Her adımda önceki adımların çıktılarına BAĞLI OL.
```

### 🚨 KURAL 7: "Staff Engineer Test"
```
Her değişiklik için sor: "Would a staff engineer approve this?"
Eğer emin değilsen, daha fazla review yap.
```

### 🚨 KURAL 8: Test Pyramid
```
- %80 Unit tests
- %15 Integration tests
- %5 E2E tests

Sadece E2E test yetmez. Her seviyede test gerekir.
```

### 🚨 KURAL 9: v2.3 Tasarım Yasakları

```
❌ fontWeight '800'/'900' YASAK — max '700'
❌ Emoji YASAK — UI'da sıfır emoji
❌ Gradient arka plan YASAK — solid renkler
❌ Mor/violet/indigo brand rengi YASAK — her zaman mavi ailesi
❌ Ham hex bileşenlerde YASAK — semantic token kullan
❌ ÖSYM teması/osymMode YASAK → Odak Modu/focusMode
❌ Survival Mode YASAK → Hızlı Tarama kullan
❌ ELO UI'da gösterilmez → CoverageScore göster
```

---

## İŞ AKIŞI

```
📌 YENİ OTURUM
└─ project-context-primer (zorunlu — atlanamaz)
   └─ .agent/knowledge/INDEX.md oku → önemli kararları yükle
   └─ .agent/CONTEXT.md oku → paylaşılan dil ve formüller

💡 YENİ GÖREV (belirsiz fikir varsa)
└─ /brainstorm → scope doc üret
└─ /enhance → belirsiz isteği netleştir
└─ /plan → planı oluştur

💡 YENİ GÖREV (net plan varsa)
└─ /plan veya writing-plans (büyük görevlerde)
└─ Planı .agent/CURRENT_TASK.md'ye yaz
└─ Adımları sırayla uygula (kpss-step-tracker)

🔨 KOD YAZARKEN
└─ /build ile incremental-implementation
└─ Her dosya için VERIFY bölümünü oku
└─ Tüm kontrolleri yap
└─ TypeScript hatası sıfır → sonraki adıma geç

🔧 BAĞIMLILIK EKLERKEN
└─ /audit → güvenlik taraması (ZORUNLU npm install öncesi)

🧪 TEST
└─ /test veya verification-before-completion
└─ Test pyramid'e uygun testler yaz
└─ Her görev [VERIFY] ile doğrula

📋 COMMIT
└─ /review veya code-review (zorunlu)
└─ Conventional commit formatı:
   feat(soru): yeni soru ekleme
   fix(exam): sınav timer bug
   refactor(theme): tema optimizasyonu

🚨 HATA/KRİZ ANINDA
└─ /incident → 4 aşamalı müdahale

🏁 BRANCH BİTİŞİNDE
└─ /finish → test, temizlik, merge kararı
└─ /ship → pre-launch checklist
```

---

## SKILL ÖNCELİK SIRASI

| Öncelik | Skill | Ne Zaman |
|---------|-------|----------|
| 1 | `project-context-primer` | Her oturum başında — ZORUNLU |
| 2 | `code-review` | Her dosya yazımından sonra — ZORUNLU |
| 3 | `writing-plans` | Büyük görevlerden önce |
| 4 | `verification-before-completion` | Görev bitiminde — ZORUNLU |
| 5 | `kpss-step-tracker` | Her görev başında |
| 6 | `knowledge-base-update` | Önemli bir şey öğrenildiğinde |

---

## BİLGİ KALICIĞI

Oturumlar arası bilgi `.agent/knowledge/` dizininde saklanır:
- `INDEX.md` — Tüm bilgi girişlerinin listesi
- `CONTEXT.md` — Paylaşılan dil, mimari terimler, formüller
- `decision/*.md` — Mimari kararlar ve gerekçeleri (ADR)
- `convention/*.md` — Kod standartları ve naming kuralları
- `bug/*.md` — Bulunan hatalar ve çözümleri
- `gotcha/*.md` — Dikkat edilmesi gereken tuzaklar

---

## LLM ZAYIFLIKLARINA KARŞI KORUMA KATMANLARI

### Katman 1: Yapı
```
├── .agent/
│   ├── skills/        # Skill tanımları (process enforcement)
│   ├── rules/         # Kod kuralları (quality enforcement)
│   ├── agents/        # Uzman persona tanımları
│   └── knowledge/     # Kalıcı bilgi tabanı
├── CONTEXT.md          # Paylaşılan dil
├── hooks/             # Çalışma zamanı tetikleyicileri
└── .claude/commands/  # Slash komutları
```

### Katman 2: Zorunlu Workflow
```
1. Oturum başı → project-context-primer
2. Görev alımı → README ve INDEX.md oku
3. Planlama → writing-plans (büyük görevlerde)
4. Uygulama → VERIFY ile kontrol
5. Review → code-review
6. Ship → shipping-and-launch
7. Oturum sonu → CURRENT_TASK.md güncelle
```

### Katman 3: Progressive Disclosure
```
SKILL.md = Giriş noktası (minimal token)
Referanslar = Gerektiğinde yüklenir
```

---

## PROJE YAPISI (KPSS)

```
KPSS-ONLISANS/
├── app/                          # Sayfalar (expo-router)
│   ├── (tabs)/                   # Tab bar sayfaları
│   │   ├── index.tsx            # Ana sayfa
│   │   ├── practice.tsx         # Soru çözüm
│   │   ├── topics.tsx           # Konular
│   │   ├── review.tsx           # Günlük tekrar
│   │   └── stats.tsx            # İstatistikler
│   ├── question/[id].tsx        # Soru detay
│   ├── topic/[id].tsx           # Konu detay
│   ├── matching/                # Eşleştirme oyunu
│   ├── quick-scan/              # Hızlı Tarama (Survival kaldırıldı)
│   ├── anxiety/                 # Sınav Psikolojisi
│   ├── mistakes/                # Hata Albümü
│   ├── current-events/          # Güncel Bilgiler
│   └── exam/                     # Sınav modülleri
│       ├── setup.tsx            # Sınav kurulumu
│       ├── active.tsx           # Aktif sınav
│       ├── result/[id].tsx      # Sınav sonucu
│       └── history.tsx           # Sınav geçmişi
├── src/
│   ├── components/               # UI bileşenleri
│   ├── hooks/                   # Custom React hooks
│   ├── repositories/            # Veri erişim katmanı
│   ├── database/                # SQLite ve migration
│   ├── constants/               # Sabitler ve config
│   ├── types/                   # TypeScript tipleri
│   ├── utils/                   # Yardımcı fonksiyonlar
│   └── theme/                   # Tema sistemi (lightTokens/darkTokens/focusTokens)
└── assets/                       # Görseller ve fontlar
```

---

## CONVENTIONAL COMMITS FORMATI

```
feat(soru): kpss-soru-veritabanina-yeni-soru-ekle
fix(exam): sınav-suresi-hesaplama-duzeltmesi
refactor(theme): karanlik-mod-tema-optimizasyonu
docs(readme): kurulum-rehberi-guncelleme
chore(deps): expo-sqlite-versiyon-guncelleme
test(progress): tekrarlama-araligi-testi
style(ui): konu-karti-gorsel-duzeltme
```

---

## KRITIK DAVRANIŞ KURALLARI

1. **Belirsizlikte SOR** — varsayım yapma, kullanıcıya sor
2. **Kapsamı GENİŞLETME** — görev tanımı dışına çıkma
3. **5+ dosya etkileniyorsa** — önce plan göster, onay al
4. **Test geçmedi = bitmedi** — "çalışıyor" yanıltıcı olabilir
5. **Tampon bellek (cache) yok** — her oturumda tam bilgi yükle
6. **Değişiklik boyutu ~100 satır** — büyükse böl
7. **"Seems right" asla yeterli değil** — kanıt gerekir

---

## KAYNAK DOSYALARI

- **Plan:** `user_input_files/KPSS-Onlisans-v2_3.txt` — 34 adımlı (Step 0 dahil) v2.3 planı
- **Mevcut durum:** `.agent/CURRENT_TASK.md` — Aktif görev takibi
- **Bilgi tabanı:** `.agent/knowledge/INDEX.md` — Kalıcı bilgiler
- **Paylaşılan dil:** `.agent/CONTEXT.md` — Mimari terimler, formüller

---

## INSPIRASYON KAYNAKLARI

Bu agent kit aşağıdaki kaynaklardan ilham alır:
- **Google Engineering Practices:** Software Engineering at Google
- **addyosmani/agent-skills:** Production-grade engineering skills
- **mattpocock/skills:** Skills for real engineers (not vibe coding)
- **Hyrum's Law:** API tasarım ilkeleri
- **Beyonce Rule:** Test yazma disiplini

**Son Güncelleme:** 2026-05-25
**Versiyon:** 2.3