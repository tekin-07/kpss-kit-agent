# Code Review

**name:** code-review
**description:** Commit öncesi zorunlu kod inceleme. Syntax, temizlik, güvenlik, performans ve KPSS kuralları kontrol eder. "Would a staff engineer approve this?" prensibini uygular.
**use-when:** Commit öncesi (preCommit hook), PR açılmadan önce, "/review" komutuyla, kod inceleme istendiğinde

---

## Overview

Her kod değişikliği commit öncesi incelenir. 6 eksenli kontrol: Syntax → Temizlik → Güvenlik → Performans → KPSS Kuralları → Test Edilebilirlik

Bu skill, Google mühendislik pratiğinden ilham alır: "Change sizing ~100 lines" kuralı, beş eksenli code review ve review hız normları.

## When to Use

- `git commit` öncesi (otomatik tetikleyici)
- Pull Request açılmadan önce
- "Kodu incele" veya `/review` emri verildiğinde
- Kritik dosyalarda değişiklik sonrası

## Process

### 6 Eksenli İnceleme

```
1. [SYNTAX] → Tip hataları ve linting
2. [CLEANUP] → Debug kod ve gereksiz dosyalar
3. [SECURITY] → Onay gerektiren komutlar ve tehlikeli kod
4. [PERFORMANCE] → FlatList optimizasyonu ve memory leak
5. [KPSS-RULES] → Proje standartları ve convention
6. [TESTABILITY] → Test yazılabilirlik ve mock edilebilirlik
```

### Kontrol Detayları

#### [SYNTAX] Tip ve Sözdizimi

```bash
# TypeScript derleme
npx tsc --noEmit

# ESLint kontrolü (varsa)
npm run lint
```

- TypeScript hatası yok
- ESLint uyarısı yok (error seviyesi)
- Import sıralaması doğru

#### [CLEANUP] Temizlik

- [ ] Debug log'ları kaldırıldı (`console.log`, `console.error` - test dışı)
- [ ] `TODO:` ve `FIXME:` yorumları ele alındı
- [ ] Gereksiz comment'ler temizlendi
- [ ] Kullanılmayan import'lar silindi
- [ ] `// @ts-ignore` kullanımı gerekçeli

#### [SECURITY] Güvenlik Kontrolü

**Onay gerektiren komutlar:**
- `DROP TABLE`, `DROP DATABASE`
- `DELETE FROM` ( WHERE yoksa)
- `rm -rf`
- `expo prebuild --clean`

**Tehlikeli kod kontrolü:**
- Hardcoded API key veya secret yok
- SQL injection riski yok (`${variable}` yerine `?` kullanımı)
- Exposed sensitive data yok (password, token)

#### [PERFORMANCE] Performans

- [ ] `FlatList` → `getItemLayout` ve `keyExtractor` var
- [ ] `useEffect` cleanup fonksiyonları mevcut
- [ ] Timer/Subscription → `clearTimeout`/`unsubscribe` var
- [ ] Gereksiz re-render yok (useCallback, useMemo)
- [ ] Lazy loading uygulandı (gerekliyse)

#### [KPSS-RULES] Proje Kuralları

- [ ] Dosya isimleri PascalCase (Component, Screen)
- [ ] Hook isimleri camelCase (useExam, useTimer)
- [ ] Repository isimleri PascalCase (ExamRepository)
- [ ] Enum değerleri SCREAMING_SNAKE_CASE
- [ ] Subject enum değerleri Türkçe (TURKCE yerine TURKISH)

#### [TESTABILITY] Test Edilebilirlik

- [ ] Bağımlılıklar injection edilebilir (constructor veya props)
- [ ] External API mock edilebilir
- [ ] Database işlemleri test edilebilir mock ile
- [ ] Side effects minimize edilmiş

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Sadece küçük bir fix, incelemeye gerek yok" | Küçük fix'ler büyük sorunlara yol açabilir. |
| "Testler zaten geçiyor" | Test ≠ Code review. İkisi farklı kontrol. |
| "Linting temiz, başka sorun yok" | Linter sadece syntax yakalar. Logic, security, perf ayrı kontrol. |
| "Review zaman alıyor, hızla geçeyim" | Review'da yakalanan bug, production'da yakalanandan 10x ucuz. |
| "Değişiklik çok küçük, bir daha bakmama gerek yok" | Beyonce Rule: "If you liked it, you should've put a test on it." |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda code review atlanıyor olabilir:**

- "Zaten test ettim, çalışıyor" deniliyor
- Commit mesajı yok veya yetersiz
- Değişiklik çok büyük (>300 satır)
- Yeni bağımlılık eklendi ama review yapılmadı
- Güvenlik açısı düşünülmedi
- 5 eksenden herhangi biri atlandı

---

## Review Çıktı Formatı

```markdown
## Code Review Raporu

**Dosyalar:** [file1.ts, file2.ts]
**Commit:** [hash veya mesaj]
**Tarih:** [YYYY-MM-DD]
**Agent:** kpss-developer

### Sonuç: [✅ PASS / ❌ FAIL / ⚠️ WARNINGS]

#### [SYNTAX] - ✅
TypeScript: 0 hata
ESLint: 0 error

#### [CLEANUP] - ⚠️
- console.log: 2 adet (satır 45, 67)
- TODO: 1 adet (satır 89)

#### [SECURITY] - ✅
Tehlikeli komut: Yok
Hardcoded secret: Yok

#### [PERFORMANCE] - ✅
FlatList optimized: Evet
Memory leak risk: Yok

#### [KPSS-RULES] - ✅
Naming conventions: Uyumlu
Enum values: Doğru

#### [TESTABILITY] - ✅
Mock edilebilirlik: Evet

### Action Items
- [ ] console.log'ları kaldır (file1.ts:45, 67)
- [ ] TODO'yu ticket'a bağla veya fixle

### Onay
[✅] Review tamamlandı, commit edilebilir.
[❌] Review başarısız, düzeltmeler gerekli.
```

---

## Slash Commands Entegrasyonu

| Komut | Skill | Ana Prensip |
|-------|-------|-------------|
| `/review` | code-review | Improve code health |
| `/code-simplify` | code-simplification | Clarity over cleverness |

---

## Critical Rule

> ⚠️ **Pre-commit review ZORUNLU**
>
> Hook tetikleyicisi: `hooks/hooks.json` → `preCommit`
>
> Review atlanırsa commit engellenir veya kritik karar onayı istenir.

> 💡 **Staff Engineer Test:** Her değişiklik için sor: "Would a staff engineer approve this?"
> Eğer emin değilsen, daha fazla review yap.