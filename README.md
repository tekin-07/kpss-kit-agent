# KPSS Önlisans Agent Kit

**LLM'lerin zaaflarını kapatmak için tasarlanmış, KPSS v2.3 projesine özel geliştirme çerçevesi.**

*addyosmani/agent-skills, mattpocock/skills, vibe-coder-kit ve superpowers'tan ilham alınmıştır.*

---

## 🎯 Amaç

Bu repo, Codex CLI ve diğer AI asistanlarının yaygın sorunlarını çözmek için oluşturulmuştur:

| Problem | Çözüm |
|---------|-------|
| Adım atlama | Zorunlu step tracker + 34 adımlı plan (Step 0 dahil) |
| Halüsinasyon | Doğrulama zinciri (verification) |
| Kapsam sızması | Scope enforcement + scope doc |
| Spagetti kod | Kod hijyeni kuralları + code review |
| Test atlatma | Verification-before-completion |
| Bellek kaybı | Knowledge base (INDEX.md) |
| Güvenlik riskleri | Onay mekanizması |
| v2.3 tasarım ihlalleri | KURAL 9: Tasarım yasakları |

---

## 🆕 v2.3 Değişiklikleri

| Değişiklik | Eski (v2.1/v2.2) | Yeni (v2.3) |
|-----------|-----------------|-------------|
| Tema sistemi | `Colors.light/dark/osym` | `SemanticTokens (lightTokens/darkTokens/focusTokens)` |
| Mod adı | ÖSYM Teması / osymMode | Odak Modu / focusMode |
| Survival | `app/survival/` | **Silindi** → `app/quick-scan/` |
| ELO UI | Gösteriliyordu | **Kaldırıldı** → CoverageScore |
| dailyGoal default | 20 | **70** |
| Günlük hedef seçenekleri | [10, 20, 30] | **[40, 70, 100]** |
| Timer eşikleri | %26 sarı | **%50 sarı / %10 kırmızı** |
| fontWeight max | Belirsiz | **'700'** (800/900 yasak) |
| Emoji | Vardı | **Sıfır** |
| Gradient | Vardı | **Yasak** |
| "Hiperdüzeltme" | Vardı | **"Emin Ama Yanlış"** |
| "DANGER ZONE" | Vardı | **"Veri Yönetimi"** |
| "Tebrikler!" | Vardı | **Kaldırıldı** |
| Navigasyon | String birleştirme | **{ pathname, params }** |
| Tipografi | Varsayılan font | **Plus Jakarta Sans** |

---

## 📁 Yapı

```
kpss-agent-kit/
├── AGENTS.md                    # Ana yönerge (oturum başı okunur)
├── PI-CLI.md                    # PI CLI kurulum ve kullanım rehberi
├── .agent/
│   ├── skills/                  # 14 Skill tanımı (workflow'lar)
│   │   ├── project-context-primer/   # Oturum başı bağlam yükleme
│   │   ├── writing-plans/            # Planlama ve atomik görev bölme
│   │   ├── kpss-step-tracker/       # 34 adımlı plan takibi (v2.3)
│   │   ├── verification-before-completion/  # Test ve doğrulama (v2.3 kontrolleri)
│   │   ├── code-review/             # 6 eksenli kod kontrolü
│   │   ├── knowledge-base-update/    # ADR, bug, gotcha kaydı
│   │   ├── brainstorming/           # Sokratik tasarım rafine
│   │   ├── prompt-enhancer/         # Belirsiz istek netleştirme
│   │   ├── dependency-audit/        # Güvenlik taraması
│   │   ├── incident-response/       # Kriz yönetimi
│   │   ├── finishing-development-branch/  # Branch tamamlama
│   │   ├── expo-router-navigation/   # Expo Router navigasyon pattern'leri
│   │   └── supervisor/               # LLM kontrolü ve koordinasyon
│   ├── rules/                   # 8 Kod kuralı (v2.3 UI Hijyeni dahil)
│   │   ├── code-hygiene.md      # Kod hijyeni kuralları + v2.3 UI Hijyeni
│   │   ├── code-quality.md      # Kalite standartları
│   │   ├── safety.md            # Güvenlik kuralları
│   │   └── performance.md       # Performans optimizasyonu
│   ├── agents/                  # Uzman persona
│   │   └── kpss-developer.md    # v2.3 kuralları dahil
│   ├── knowledge/               # Kalıcı bilgi tabanı
│   │   ├── INDEX.md             # v2.3 girişleri dahil
│   │   ├── mobile-design.md     # Mobil tasarım pattern'leri
│   │   ├── decision/            # ADR - Mimari kararlar
│   │   ├── bug/                 # Bulunan hatalar
│   │   ├── gotcha/              # Tuzaklar
│   │   └── convention/          # Kod standartları
│   ├── CURRENT_TASK.md          # Aktif görev takibi (v2.3)
│   ├── CURRENT_TASK.yaml       # YAML format (v2.3)
│   └── CONTEXT.md               # Paylaşılan dil + formüller (v2.3)
├── hooks/                       # Çalışma zamanı tetikleyicileri (PI CLI + 34 adım)
├── .codex/                      # CodeX CLI config
├── .cursor-plugin/              # Cursor IDE config
└── opencode.json                # OpenCode config
```

---

## ⌨️ 13 Slash Commands (PI CLI)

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

## 🚀 Kullanım

### Oturum Başlatma

Her yeni oturumda otomatik olarak `project-context-primer` çalışır:
1. `.agent/knowledge/INDEX.md` yükler
2. `.agent/CONTEXT.md` okur (paylaşılan dil, v2.3 dahil)
3. Aktif görevi okur (CURRENT_TASK.md)
4. Bilinen tuzakları hatırlatır
5. v2.3 tasarım yasaklarını hatırlatır
6. Proje bağlamını özetler

### Görev Alma

1. `/plan` veya `writing-plans` skill'ini çalıştır
2. Planı `.agent/CURRENT_TASK.md`'ye yaz
3. `kpss-step-tracker` ile adım takibi yap (34 adım)
4. Mevcut adımı öğren
5. [VERIFY] kontrollerini oku
6. v2.3 kontrollerini yap
7. Adım adım ilerle

### Test ve Doğrulama

1. `/test` veya `verification-before-completion` çalıştır
2. 6 aşamalı verification yap:
   - [FUNCTIONAL] → Kod çalışıyor mu?
   - [SYNTAX] → Tip hatası var mı?
   - [DATA] → Veri bütünlüğü sağlandı mı? (dailyGoal: 70, DAILY_GOAL_OPTIONS: [40,70,100])
   - [NAV] → Navigasyon doğru mu? (ROUTES.QUICK_SCAN var, SURVIVAL yok)
   - [UI] → Tema/UI tutarlı mı? (v2.3: emoji, gradient, fontWeight, brand renk)
   - [PERF] → Performans kabul edilebilir mi?

---

## 📋 34 Adımlı Plan (v2.3)

KPSS Önlisans v2.3 planı `user_input_files/KPSS-Onlisans-v2_3.txt` dosyasında.

| Part | Adımlar | İçerik |
|------|---------|--------|
| 0 | 00 | Proje kurulumu, paket yükleme |
| 1 | 01-05 | Tema/token, DB şeması, seed, repository, hooks |
| 2 | 06-10 | Layout/onboarding, Ana Sayfa, Soru listesi/detay, Konular |
| 3 | 11-15 | Tekrar, İstatistik, Exam data/UI/sonuç |
| 4 | 16-20 | Polish, Türkçe, v2.2 schema/repo, Olumsuz kök |
| 5 | 21-24 | Notlar, Haptic+Odak, Zaman analizi, Bildirimler |
| 6 | 25-33 | Sarmal tekrar, Hata albümü, Exam sim, Hızlı Tarama, Güncel, Tuzak, Mind map, Audit, Gezi |

---

## ⚠️ v2.3 Tasarım Yasakları (KURAL 9 — Zorunlu!)

```
❌ fontWeight '800'/'900' YASAK — max '700'
❌ Emoji YASAK — UI'da sıfır emoji
❌ Gradient arka plan YASAK — solid renkler
❌ Mor/violet/indigo brand rengi YASAK — her zaman mavi ailesi (#2563EB, #60A5FA)
❌ Ham hex bileşenlerde YASAK — semantic token kullan (colors.brand)
❌ osymMode YASAK → focusMode kullan
❌ Survival Mode YASAK → Hızlı Tarama (Quick Scan) kullan
❌ ELO UI'da gösterilmez → CoverageScore göster
❌ "Tebrikler!", "Harika!" metinleri YASAK → somut metin (net/yüzde)
❌ "Hiperdüzeltme" YASAK → "Emin Ama Yanlış" kullan
❌ "DANGER ZONE" YASAK → "Veri Yönetimi" kullan
❌ Shadow elevation 3+ YASAK → max 2
```

---

## 💡 KPSS Formülleri (CONTEXT.md)

```
Net = Doğru - (Yanlış × 0.25)

Spaced Repetition:
- Doğru = 7 gün
- Zor = 3 gün
- Yanlış = 1 gün

ELO Sistemi (sadece dahili — UI'da gösterilmez):
- Başlangıç: 1200
- ELO < 1100 → EASY sorular
- ELO 1100-1300 → MEDIUM sorular
- ELO > 1300 → HARD sorular

UI'da gösterilen: CoverageScore (%)

Timer Eşikleri:
- > %50 → Normal (yeşil)
- ≤ %50 → Caution (sarı)
- ≤ %10 → Urgent (kırmızı + pulse)

Günlük Hedef:
- Seçenekler: [40, 70, 100]
- Varsayılan: 70
```

---

## 🔧 CLI Entegrasyonları

### PI CLI
```bash
# Kurulum
npm install -g @earendil-works/pi-coding-agent

# Otomatik trigger (34 adım modu)
pi "adım 15: sınav sonuç ekranı"
```

---

## 🎓 İlham Kaynakları

Bu agent kit aşağıdaki kaynaklardan ilham alır:

| Kaynak | Katkı |
|--------|-------|
| **addyosmani/agent-skills** | Skill anatomisi, 6 eksenli review, verification patterns |
| **mattpocock/skills** | CONTEXT.md (paylaşılan dil), TDD pattern, grilling sessions |
| **vibe-coder-kit** | Incident response, prompt enhancer, brainstorming, dependency audit |
| **superpowers** | Finishing workflow, branch management |
| **Google Engineering Practices** | Change sizing (~100 lines), Test Pyramid |
| **Hyrum's Law** | API tasarım ilkeleri |
| **Beyonce Rule** | Test yazma disiplini |

---

## 📝 Lisans

MIT — KPSS Dev Team

**Versiyon:** 2.3
**Son Güncelleme:** 2026-05-25
**Plan dosyası:** KPSS-Onlisans-v2.3.txt (34 adım)