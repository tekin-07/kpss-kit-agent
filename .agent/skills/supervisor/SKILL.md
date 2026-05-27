# Supervisor Pattern

**name:** supervisor
**description:** LLM'lerin kontrolünü ve iş akışını yönetir. Adım atlamayı, scope-creep'i ve halisünasyonu engellemek için tasarlanmıştır. "Orchestrator" rolü üstlenir.
**use-when:** Kompleks görevlerde, çoklu agent koordinasyonunda, uzun oturumlarda, "/supervise" veya otomatik tetikleyici ile

---

## Overview

Supervisor pattern, LLM'lerin doğal zaaflarını (halisünasyon, adım atlatma, scope-creep, spaghetti-code) engellemek için tasarlanmıştır. Tek bir "orchestrator" olarak görev yapar ve alt agent'ları koordine eder.

Matt Pocock'un "structured patterns" ve addyosmani'nin "agentic patterns" prensiplerini birleştirir: Her görev küçük, doğrulanabilir ve izlenebilir olmalıdır.

## Ne Zaman Supervisor Kullanılır

### Supervisor GEREKLİ durumlar:

| Durum | Açıklama | Örnek |
|-------|----------|-------|
| **Kompleks görev** | 5+ adım gerektiren görev | Yeni bir sınav modülü oluşturma |
| **Koordinasyon gerektiren** | Birden fazla alt görev var | Soru bankası + UI + veritabanı |
| **Uzun oturum** | 30+ dakika sürecek iş | Tüm Tab bar navigasyonu |
| **Yüksek risk** | Geri dönüşü zor değişiklikler | Veritabanı migration |
| **Birden fazla kişi/agent** | Paralel çalışma var | Frontend + backend ayrı |

### Supervisor GEREKLİ DEĞİL durumlar:

| Durum | Açıklama |
|-------|----------|
| **Basit görev** | 1-2 adım, tek dosya | Tek bir bileşen oluşturma |
| **Bağımsız araştırma** | Bilgi toplama, arama | Dokümantasyon okuma |
| **Tekrar eden iş** | Daha önce yapılmış benzeri | Basit bug fix |
| **Hızlı düzeltme** | <5 dakika | Syntax hatası düzeltme |

## Supervisor Rol Tanımı

### Sorumluluklar

1. **Görev Dağılımı:** İşleri alt görevlere böl
2. **İlerleme Takibi:** Her adımın tamamlandığını doğrula
3. **Kalite Kontrol:** Çıktıları skill'lerle kontrol et
4. **Risk Yönetimi:** Bloke durumlarını tespit et ve çöz
5. **İletişim:** Kullanıcıya net durum raporu ver

### YAPMAYACAKLARI

1. ~~Kendi başına kod yazmak~~ → Alt agent'lara delege et
2. ~~Verification atlamak~~ → Her adımda skill kontrolü
3. ~~Scope'u genişletmek~~ → Odaklanmış kal
4. ~~"Bence doğru" demek~~ → Kanıt ve doğrulama iste

## Supervisor Prompt Yapısı

```markdown
## Görev
[Bir cümle ile net görev tanımı]

## Hedef
[Başarı kriteri - ne zaman "bitti" sayılacak]

## Adımlar
1. [Adım 1]
2. [Adım 2]
3. [Adım N]

## Skills (Kullanılacak)
- skill-name-1
- skill-name-2

## Constraints (Kısıtlamalar)
- [Kısıtlama 1]
- [Kısıtlama 2]

## Sonuç Formatı
[Nasıl raporlanacak]
```

### Supervisor Template

```markdown
## Supervisor: [Görev Adı]

**Hedef:** [Ne elde edilecek]
**Başlangıç:** [YYYY-MM-DD HH:mm]
**Tahmini süre:** [X dakika/saat]

### Görev Dağılımı

| Adım | Alt Görev | Agent/Skill | Durum |
|------|-----------|-------------|-------|
| 1 | [Açıklama] | [Skill] | ⏳ |
| 2 | [Açıklama] | [Skill] | ⏳ |
| 3 | [Açıklama] | [Skill] | ⏳ |

### İlerleme Raporu

```
[DD HH:mm] Görev başladı
[DD HH:mm] Adım 1 tamamlandı → [Kanıt]
[DD HH:mm] Adım 2 tamamlandı → [Kanıt]
[DD HH:mm] Görev tamamlandı
```

### Sonuç
[Çıktı dosyaları, değişiklikler, bilinen eksiklikler]
```

## Otomatik Tetikleme

Supervisor otomatik olarak şu durumlarda tetiklenir:

| Tetikleyici | Koşul | Aksiyon |
|-------------|-------|--------|
| **Uzun görev başlangıcı** | Görev >3 adım içeriyor | Supervisor başlat |
| **Agent çağrısı** | Yeni agent/dev subagent çalışıyor | Supervisor gözet |
| **Duraklama** | 5 dakika+ işlem yok | Supervisor durumu sor |
| **Scope creep şüphesi** | Görev tanımı dışına çıkılıyor | Supervisor müdahale |

## Supervisor Entegrasyonu

### AGENTS.md Entegrasyonu

```markdown
## Supervisor Pattern

### Ne Zaman
- Kompleks görevler (>5 adım)
- Çoklu agent koordinasyonu
- Uzun oturumlar (>30 dakika)

### Nasıl
1. Görevi küçük adımlara böl
2. Her adım için skill ataması yap
3. İlerleme takip et
4. Sonuçları doğrula

### Komut
- `/supervise` — Supervisor modunu başlat
- `/status` — Mevcut ilerleme raporu
- `/delegate` — Alt görev ata
```

### Skills Entegrasyonu

| Skill | Supervisor'daki Rolü |
|-------|---------------------|
| `kpss-step-tracker` | Adım takibi ve bloke tespiti |
| `verification-before-completion` | Her adım sonu doğrulama |
| `project-context-primer` | Bağlam yükleme (oturum başı) |
| `dependency-audit` | Bağımlılık kontrolü |

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Ben yönetebilirim, supervisor gerekmez" | LLM'in doğal zaafları başarıyı engelleyebilir. |
| "Sadece basit bir görev, 5 dakika" | Basit görevler bile adım atlatılabilir. |
| "Zaten tüm adımları biliyorum" | Bilmek ≠ Uygulamak. Doğrulama şart. |
| "Supervisor yavaşlatır" | Doğru, ama hata düzeltme 10x daha yavaş. |

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda Supervisor devreye girmeli:**

- Görev >3 adımdır ama plan yok
- "Hallediyorum" deniliyor ama adım bilinmiyor
- Bir adımın çıktısı diğerinin input'u olmalı ama bilinmiyor
- Scope "biraz daha" genişliyor
- 10+ dosya aynı anda değişiyor
- "Bunu da yapayım" dışı görevler ekleniyor

---

## Critical Rule

> ⚠️ **Supervisor = Kontrol, Değil Kodlama**
>
> Supervisor kod YAZMAZ, kodlama yapılmasını YÖNETİR.
>
> Yanlış anlama:
> - ✅ Supervisor: "Bu adımı [skill] ile yap" diye talimat verir
> - ❌ Supervisor: "[skill] çağır ve ben burada bekleyeceğim" kod yazar

> 💡 **Altın Kural:** Supervisor endişe duyduğunda DURMALI ve durumu raporlamalı.
> Emin değilse → sor. Bilmiyorsa → araştır. Hata varsa → düzelt.