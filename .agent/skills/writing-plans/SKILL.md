# Writing Plans

**name:** writing-plans
**description:** Onaylanmış bir scope veya fikri somut, uygulanabilir bir implementasyon planına dönüştürür. Değişiklikleri, sıralarını, bağımlılıkları, riskleri ve checkpoint'leri tanımlar.
**use-when:** Büyük görevler öncesi, plan oluşturulması istendiğinde, "/plan" komutuyla

---

## Overview

Matt Pocock'un "small, atomic, verifiable" ve addyosmani'nin "planning-and-task-breakdown" prensiplerini uygular. Her görev 2 saatten kısa, bağımsız commit olabilir ve test edilebilir olmalı.

## When to Use

- Büyük bir feature başlatılmadan önce
- "Nasıl yapacağız?" sorulduğunda
- Plan oluşturulması istendiğinde
- Her `/plan` komutuyla

## Process

### Adım 1: Scope Yükle

Eğer scope doc varsa yükle:
```bash
ls .agent/SCOPE-*.md | head -1 | xargs cat
```

Yoksa: Scope belirsiz, önce clarify et.

### Adım 2: Etkilenen Alanları Haritala

Mevcut kod tabanını tara ve neyin değişeceğini belirle:

```
app/(tabs)/practice.tsx         ← Yeni filtre: renk etiketi
src/components/FilterBar.tsx    ← Güncellenecek: renk chip'leri
src/hooks/useQuestions.ts      ← Güncellenecek: renk bazlı filtre
src/repositories/ProgressRepository.ts  ← Güncellenecek: getByColorTag()
```

Her etkilenen dosya için:
- **Yeni mi, değişiyor mu, siliniyor mu?**
- **Başka ne bu dosyaya bağımlı?** (kırmadan değiştirilebilir mi?)

### Adım 3: Görevleri Atomik Parçalara Böl

Her görev:
- **Tek bir şey** yapar
- **Bağımsız commit** olabilir
- **Test edilebilir** (tamamlandığını nasıl anlarsın?)
- **2 saatten kısa** (daha uzunsa böl)

```markdown
## Görev Listesi

### T1: ProgressRepository — getByColorTag() metodu
- Dosya: src/repositories/ProgressRepository.ts
- İçerik: Renk etiketine göre soru filtreleme
- Bağımlılık: Yok (ilk adım)
- Test: 'RED' filtresi sadece kırmızı etiketli soruları döndürüyor

### T2: useQuestions — renk bazlı quickFilter
- Dosya: src/hooks/useQuestions.ts
- İçerik: 'red_tag', 'orange_tag' vb. filtreleri ekle
- Bağımlılık: T1 (metot mevcut olmalı)
- Test: FilterBar'da renk chip'ine tıklayınca doğru sorular geliyor

### T3: FilterBar — renk etiketi chip'leri
- Dosya: src/components/FilterBar.tsx
- İçerik: Yeni chip'ler ekle (🔴 Kritik, 🟠 Karışık, 🔵 Tekrar, 🟢 Tamam)
- Bağımlılık: T2
- Test: Chip'lere tıklayınca active state görünüyor
```

### Adım 4: Bağımlılık Grafiği Çiz

```
T1 (ProgressRepository)
└── T2 (useQuestions)
└── T3 (FilterBar)
```

**Paralel çalışabilecek görevler** ayrı kollar olarak işaretle:

```
T1
├── T2 → T3 (UI kolu)
└── (başka paralel görev yok)
```

### Adım 5: Risk ve Checkpoint'leri İşaretle

Her görevin yanına:
- `[RISK]` — başarısız olursa diğerlerini bloke eder
- `[CHECKPOINT]` — bu noktada durup sonuç doğrulanabilir
- `[BREAKING]` — mevcut kodu kırar, dikkat gerekli
- `[PARALLEL]` — başka görevle aynı anda yapılabilir

```markdown
### T2: useQuestions — renk bazlı quickFilter [CHECKPOINT]
Bu görev tüm filtre sisteminin temelini oluşturuyor.
Burada durup review yapılmalı, sonra UI'ya geçilmeli.
```

### Adım 6: Planı Yaz

`implementation_plan.md` dosyasına yaz:

```markdown
# Implementasyon Planı: Renk Etiketi Filtreleme

**Tarih:** 2026-05-09
**Tahmini Süre:** 3 saat
**Kaynak:** [Scope Doc](.agent/SCOPE-*.md)

## Özet
FilterBar'a renk etiketi chip'leri eklenerek kullanıcıların soruları
renklerine göre filtreleyebilmesi sağlanacak.

## Tech Stack Kararları
| Alan | Seçim | Gerekçe |
|------|-------|---------|
| Filtre tipi | quickFilter extension | Mevcut sisteme uyum |
| Veri kaynağı | UserProgress.colorTag | Zaten mevcut kolon |

## Görevler

### 🔵 Aşama 1: Veri Katmanı (Seri)
- [ ] **T1:** ProgressRepository.getByColorTag() [CHECKPOINT]

### 🟡 Aşama 2: Hook Katmanı (T1 bitince)
- [ ] **T2:** useQuestions renk filtreleri [CHECKPOINT]

### 🟢 Aşama 3: UI (T2 bitince)
- [ ] **T3:** FilterBar renk chip'leri

## Risk Listesi
| Risk | Olasılık | Etki | Önlem |
|------|----------|------|-------|
| ColorTag null olması | Düşük | Orta | null kontrolü ekle |

## Tanımlanmamış Noktalar
- [ ] Chip'ler arası "ve" mantığı mı "veya" mantığı mı? (karar bekleniyor)

## Sonraki Adım
1. Plan onaylandıktan sonra kpss-step-tracker ile devam et
```

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Plan yapmak zaman kaybı, hemen kod yazalım" | Plan yapmayan 10x fazla rework yapar. |
| "Büyük görev, parçalara ayırmaya gerek yok" | Büyük görev = büyük risk. Parçala, yönet. |
| "İki saat çok kısa, bir görev daha büyük olmalı" | Büyük görev = bulanık. Küçük görev = odaklı. |
| "Bağımlılık önemsiz, her şeyi paralel yapabilirim" | Yanlış sıra =bloke, tekrar. Bağımlılık haritası zorunlu. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda plan eksik:**

- Görev sayısı belirsiz veya çok fazla (>10)
- Hiç görev 2 saatten kısa değil
- Bağımlılık grafiği çizilmedi
- Risk listesi yok
- Checkpoint yok
- "Sonra hallederiz" maddeler var

---

## 7 Slash Commands Entegrasyonu

| Komut | Skill | Ana Prensip |
|-------|-------|-------------|
| `/plan` | writing-plans | Small, atomic tasks |
| `/build` | incremental-implementation | One slice at a time |
| `/spec` | spec-driven-development | Spec before code |

---

## KPSS Özel Planlama Kuralları

1. **Her görev VERIFY ile bitmeli** — "Tamamlandı" = testler geçiyor
2. **Hiçbir görev "ve ayrıca" içermez** — varsa böl
3. **"Sonra hallederiz" plan'a girmez** — ya göreve dönüştür ya scope dışına at
4. **Plan değişirse güncellenir** — eski plan geçerliliğini yitirir (silme, tarih ver)
5. **Değişiklik boyutu ~100 satır** — büyükse böl
6. **Checkpoint zorunlu** — özellikle `[RISK]` işaretli görevler varsa