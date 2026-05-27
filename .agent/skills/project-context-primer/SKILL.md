# Project Context Primer

**name:** project-context-primer
**description:** Oturum başında KPSS proje bağlamını yükler. Bilinen tuzakları hatırlatır, mevcut durumu özetler, aktif görevi belirler.
**use-when:** Yeni oturum başladığında, session start hook tetiklendiğinde, "neyi bilmem gerekiyor?" sorulduğunda

---

## Overview

Her oturum başında çalışan zorunlu skill. LLM'in bağlam kaybını önler, projenin mevcut durumunu hatırlatır. Bu skill atlanamaz — oturum ne kadar kısa olursa olsun.

## When to Use

- Oturum ilk başladığında (sessionStart hook)
- "Proje hakkında ne biliyorsun?" sorulduğunda
- Uzun bir aradan sonra devam edildiğinde
- Her `/start`, `/new`, `/begin`, `/load`, `/context` komutuyla

## Process

### 6 Aşamalı Bağlam Yükleme

```
1. .agent/knowledge/INDEX.md yükle
2. .agent/CURRENT_TASK.md oku
3. README.md tara
4. .agent/CONTEXT.md oku (paylaşılan dil)
5. .agent/knowledge/ altındaki son gotcha/bug'ları oku
6. Özet üret
```

### Detaylı Adımlar

#### Step 1: Knowledge Index Okuma

```bash
cat .agent/knowledge/INDEX.md
```

→ Projedeki mevcut bilgi kategorilerini anla

#### Step 2: Aktif Görev Okuma

```bash
cat .agent/CURRENT_TASK.md
```

→ Hangi adımda olduğunu, blokajları ve bekleyen görevleri belirle

#### Step 3: README Tarama

```bash
head -100 README.md
```

→ Proje yapısını, hedefleri ve kritik kuralları hatırla

#### Step 4: CONTEXT.md Yükle

```bash
cat .agent/CONTEXT.md
```

→ Paylaşılan dil, mimari terimler, formüller (ELO, Net hesaplama, vb.)

#### Step 5: Son Öğrenmeleri Okuma

```bash
# Son 5 gotcha/bug dosyasını oku
ls -t .agent/knowledge/gotcha/ | head -5
ls -t .agent/knowledge/bug/ | head -5
```

→ Bilinen tuzakları fresh tut

#### Step 6: Özet Üretimi

Kullanıcıya sun:
```
📋 Oturum Başı Özeti
─────────────────────
Proje: KPSS Önlisans v2
Mevcut Adım: 07/33 - Sınav Ekranı
Bloke: Hayır
Sonraki: 08 - Soru Görüntüleme

⚠️ Bilinen Tuzaklar:
- SQLite transaction rollback (knowledge/gotcha/sqlite-transaction.md)
- Timer memory leak (knowledge/bug/timer-leak.md)

📌 Bu Oturumda:
- Step 07 tamamla
- [VERIFY] kontrollerini geç
- Step 08'e geç (bloke yoksa)
```

---

## Rationalizations (Mazeret Önleme)

| Mazeret | Çürütme |
|---------|---------|
| "Bağlamı hatırlıyorum, okumaya gerek yok" | Uzun oturumlarda hafıza bulanıklaşabilir. Okumak garantiler. |
| "Sadece küçük bir değişiklik yapacağım" | Küçük değişiklikler bile bağlam gerektirir. |
| "Bir önceki oturumda okumuştum" | Her oturum fresh başlamalı, state tutulmaz. |
| "Zaman kaybı, hemen başlayalım" | 2 dakikalık tarama, saatlerce yeniden iş yapmayı önler. |

---

## Red Flags (Kırmızı Bayraklar)

⚠️ **Şu durumlarda bağlam eksik:**

- Adım numarası bilinmiyor
- Bir önceki adımın ne olduğu bilinmiyor
- Bloke durumu kontrol edilmedi
- Bilinen tuzaklar hatırlanmıyor
- "Tamam şimdi ne yapacağım?" sorusu
- CONTEXT.md terimleri açıklanmadan kullanılıyor

---

## Verification (Kanıt Gereksinimleri)

Oturum başı tamamlandı sayılır:

1. **INDEX.md okundu** → Dosya listesi biliniyor
2. **CURRENT_TASK.md okundu** → Mevcut adım biliniyor
3. **CONTEXT.md okundu** → Paylaşılan dil anlaşıldı
4. **En az 1 gotcha/bug hatırlandı** → Tuzak bilinci aktif
5. **Özet üretildi** → Kullanıcıya sunuldu

### Çıktı Formatı

```
✅ Bağlam Yüklendi
──────────────────
Current Step: 07/33
Status: Aktif
Next: 08 (bloke yok)
Known Risks: 2
Last Learned: sqlite-transaction.md
Shared Language: CONTEXT.md aktif

[Özet devamı...]
```

---

## 7 Slash Commands Entegrasyonu

KPSS projesinde `/start` komutu project-context-primer'ı tetikler:

| Komut | Skill | Ana Prensip |
|-------|-------|-------------|
| `/start` | project-context-primer | Bağlamı yükle |
| `/plan` | writing-plans | Plan oluştur |
| `/verify` | verification-before-completion | Doğrula |
| `/review` | code-review | İncele |
| `/context` | project-context-primer | Bağlam yenile |