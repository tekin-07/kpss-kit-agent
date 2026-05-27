# PI CLI Configuration for KPSS Agent Kit

## Kurulum

### npm ile
```bash
npm install -g @earendil-works/pi-coding-agent
```

### pnpm ile
```bash
pnpm add -g @earendil-works/pi-coding-agent
```

### curl ile
```bash
curl -fsSL https://pi.dev/install.sh | sh
```

## PI CLI Konfigürasyonu

PI CLI `~/.pi/` dizininde çalışır. KPSS projesi için aşağıdaki yapıyı kullan:

```
~/.pi/
├── config.json           # Global PI ayarları
├── agent/
│   └── KPSS/            # KPSS projeye özel agent
│       └── AGENTS.md
├── skills/              # Global skills (opsiyonel)
└── history/             # Oturum geçmişi
```

### config.json
```json
{
  "model": "anthropic/claude-sonnet-4",
  "temperature": 0.7,
  "maxTokens": 8192,
  "skills": {
    "paths": [
      "/path/to/kpss-agent-kit/.agent/skills"
    ],
    "autoLoad": true
  },
  "agent": {
    "systemPrompt": "KPSS Önlisans Agent Kit v2.0"
  },
  "history": {
    "treeEnabled": true,
    "maxSessions": 100
  }
}
```

## Agent Kit Entegrasyonu

### Otomatik Trigger (33 Adım)

PI CLI, KPSS projesinde 33 adımlı planı otomatik olarak takip eder:

1. **Oturum başı**: `project-context-primer` otomatik çalışır
2. **Planlama**: `/plan` veya "adım" kelimesi → `writing-plans` tetiklenir
3. **Kod yazımı**: Her adımda `kpss-step-tracker` rehberlik eder
4. **Commit**: `code-review` otomatik kontrol yapar
5. **Doğrulama**: `verification-before-completion` tüm kontrolleri yapar

### 33 Adımlı Plan Otomatik Tetikleyiciler

Her prompt verdiğinde (örn: "adım 1", "adım 15", "sonraki adım"):
1. Mevcut adım okunur
2. [VERIFY] kontrolleri gösterilir
3. Adım tamamlandığında otomatik sonraki adıma geçiş

### Manuel Komutlar

| Komut | Skill | Açıklama |
|-------|-------|----------|
| `/start` | project-context-primer | Bağlamı yükle |
| `/plan` | writing-plans | Plan oluştur |
| `/build` | incremental-implementation | Adım adım kod yaz |
| `/test` | verification-before-completion | Testleri çalıştır |
| `/review` | code-review | Kodu incele |
| `/verify` | verification-before-completion | Doğrula |
| `/ship` | shipping-and-launch | Yayınla |
| `/brainstorm` | brainstorming | Fikir geliştir |
| `/enhance` | prompt-enhancer | İsteği netleştir |
| `/audit` | dependency-audit | Paket güvenliği tara |
| `/incident` | incident-response | Hata müdahalesi |
| `/finish` | finishing-development-branch | Branch bitir |

## Kullanım Örnekleri

### Yeni oturum başlat
```bash
pi
# veya
pi --project /path/to/KPSS-ONLISANS
```

### Belirli bir adımı çalıştır
```bash
pi "adım 15'i çalıştır: konu detay ekranı"
```

### Planı görüntüle
```bash
pi "/plan konu listesi oluştur"
```

### Sadece test çalıştır
```bash
pi "/test sınav modülü"
```

## PI CLI CLI Komutları

| Komut | Açıklama |
|-------|----------|
| `Ctrl+L` | Model değiştir |
| `Ctrl+P` | Favoriler arası geç |
| `Enter` | Steering (mevcut araç kesilir) |
| `Alt+Enter` | Follow-up (agent bitene kadar bekle) |
| `/tree` | Oturum ağacını görüntüle |
| `/export` | HTML'e aktar |
| `/share` | GitHub gist'e yükle |
| `/model` | Model listesi |

## Environment Değişkenleri

```bash
# API anahtarları
ANTHROPIC_API_KEY=sk-...
OPENAI_API_KEY=sk-...
GOOGLE_API_KEY=...

# PI özel ayarları
PI_SKILLS_PATH=~/.pi/skills
PI_HISTORY_PATH=~/.pi/history
PI_AGENT=KPSS
```

## Daha Fazla Bilgi

- **Resmi site**: https://pi.dev
- **Dokümantasyon**: https://pi.dev/docs/latest
- **Discord**: https://discord.gg/3cU7Bz4UPx
- **GitHub**: https://github.com/earendil-works/pi

---

**Versiyon:** 2.0
**Son Güncelleme:** 2026-05-11