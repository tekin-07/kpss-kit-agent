# Kod Hijyeni Kuralları

## Kod Temizliği

### Yorumlar
```
✅ DOĞRU: Sadece fonksiyon/metot başlıklarında kısa açıklama
❌ YANLIŞ: Satır içi detay açıklamaları, gereksiz yorumlar

Örnek DOĞRU:
/**
 * Net puanı hesaplar.
 * Formül: doğru - (yanlış × 0.25)
 */
function calculateNet(correct: number, wrong: number): number

Örnek YANLIŞ:
// Bu fonksiyon net hesaplar
const net = correct - (wrong * 0.25); // yanlış cezası
```

### Debug Kodu
```
✅ DOĞRU: Commit öncesi tüm debug kodu kaldırılır
❌ YANLIŞ: console.log, print(), debugger bırakılması

Zorunlu kaldırma:
- console.log
- console.warn
- console.debug
- console.error (exception handling dışında)
- debugger
- print() (Python)
- breakpoint (genel)
```

### Hassas Veri Yönetimi
```
✅ DOĞRU: .env dosyası kullanımı, API key'ler kodda yok
❌ YANLIŞ: Sert kodlanmış API key, token, şifre

Doğru örnek:
const API_KEY = process.env.OPENAI_API_KEY;

Yanlış örnek:
const API_KEY = "sk-1234567890abcdef";
```

### Env Değişkenleri
```
✅ DOĞRU: Yeni env variable eklendiğinde .env.example güncellenir (açıklama zorunlu)
❌ YANLIŞ: .env.example güncellenmeden env kullanımı

Format:
# .env.example
# OPENAI_API_KEY: OpenAI GPT API key (https://platform.openai.com)
OPENAI_API_KEY=
```

## Spagetti Kod Önleme

### DRY (Don't Repeat Yourself)
```
✅ DOĞRU: 3+ yerde tekrar eden kod extract edilir
❌ YANLIŞ: Copy-paste kod, gereksiz soyutlama

Kabul edilebilir tekrar (extract etme):
- 2 veya daha az yerde kullanım
- 6 ay sonra anlaşılırlık açısından sorun yok

Zorunlu extract:
- 3+ yerde tekrar
- Mantıksal değişiklik gerektiğinde tüm yerleri güncelleme ihtiyacı
```

### Soyutlama Eşiği
```
Soru önce: "3+ yerde kullanılacak mı? 6 ay sonra anlaşılır mı?"
- Her iki cevap da Evet → extract et
- En az biri Hayır → bırak, tekrar düşün
```

### Dosya Organizasyonu
```
✅ DOĞRU: Her dosya tek bir sorumluluk (single responsibility)
❌ YANLIŞ: God dosyalar, çok amaçlı bileşenler

KPSS için örnek:
- QuestionRepository.ts → sadece soru veritabanı işlemleri
- useQuestions.ts → sadece soru ile ilgili state ve logic
- Timer.tsx → sadece timer görüntüleme
```

## Import Düzeni
```
✅ DOĞRU: Kategorilere göre gruplandırılmış import'lar
❌ YANLIŞ: Karışık, düzensiz import'lar

Doğru örnek:
// React
import React, { useState, useEffect } from 'react';

// Expo/React Native
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';

// Internal imports (absolute path)
import { useTheme } from '../theme';
import { useDatabase } from '../hooks/useDatabase';
import { ROUTES } from '../constants/routes';

// Types
import type { Question } from '../types';
```

## Naming Conventions

### Dosya Adları
```
✅ React components: PascalCase.tsx
✅ Hooks: camelCase.ts (useExam.ts)
✅ Repository: PascalCase.ts (QuestionRepository.ts)
✅ Utils: camelCase.ts (dateUtils.ts, formatUtils.ts)
✅ Constants: camelCase.ts veya UPPER_SNAKE_CASE.ts

❌ kebab-case, snake_case (React Native'da sorun çıkarabilir)
```

### Değişken ve Fonksiyon Adları
```
✅ camelCase: calculateNet, getQuestionById
✅ UPPER_CASE (const): MAX_RETRIES, API_URL
✅ PascalCase (class): class QuestionRepository

❌ Hungarian notation: strName, iCount (kullanma)
❌ Türkçe karakterli değişkenler: soruMetni (kaçın)
```

## v2.3 UI Hijyeni — Zorunlu Kurallar

### Tasarım Yasakları

```
✅ DOĞRU: colors.brand (useTheme token)
❌ YANLIŞ: color: '#2563EB' (hardcoded hex — bileşende yasak)

✅ DOĞRU: fontWeight: '700'
❌ YANLIŞ: fontWeight: '800' veya '900' (proje geneli yasak)

✅ DOĞRU: <Text>Başla</Text>
❌ YANLIŞ: <Text>🚀 Başla</Text> (emoji — UI'da sıfır)

✅ DOĞRU: backgroundColor: colors.bg (solid)
❌ YANLIŞ: LinearGradient veya gradient renk (yasak)

✅ DOĞRU: elevation: 2 (veya daha az)
❌ YANLIŞ: elevation: 3 (veya daha fazla)
```

### Terminoloji Hijyeni

```
❌ YANLIŞ: osymMode, ÖSYM teması
✅ DOĞRU: focusMode, Odak Modu

❌ YANLIŞ: Survival Mode, Hayatta Kalma
✅ DOĞRU: Quick Scan, Hızlı Tarama

❌ YANLIŞ: ELO değeri göster (UI'da)
✅ DOĞRU: coverageScore göster

❌ YANLIŞ: DANGER ZONE
✅ DOĞRU: Veri Yönetimi

❌ YANLIŞ: Tebrikler!
✅ DOĞRU: Somut metin (net sayı, yüzde vb.)

❌ YANLIŞ: Hiperdüzeltme
✅ DOĞRU: Emin Ama Yanlış

❌ YANLIŞ: streak, fire emoji
✅ DOĞRU: ActivityHeatmap (28 gün, mavi tonlar)
```

### Brand Renk Kuralı

```
✅ DOĞRU: colors.brand (useTheme'dan)
   - lightTokens.brand = '#2563EB' (mavi-600)
   - darkTokens.brand = '#60A5FA' (blue-400)

❌ YANLIŞ: Mor/violet/indigo brand rengi
   - '#818CF8' (indigo-400) — YASAK
   - '#A78BFA' (violet-400) — YASAK
   - '#8B5CF6' (purple-500) — YASAK
```

## Commit Öncesi Kontrol Listesi

- [ ] console.log yok
- [ ] debugger yok
- [ ] console.error (loglama dışında) yok
- [ ] Açıklama yorumları temiz
- [ ] Import'lar düzenli
- [ ] Gereksiz import yok (unused)
- [ ] Hardcoded değer yok (constants dışında)
- [ ] Test varsa çalışıyor

### v2.3 UI Kontrolleri

- [ ] Sıfır emoji UI'da
- [ ] Sıfır gradient arka plan
- [ ] fontWeight max '700'
- [ ] Brand rengi: sadece mavi ailesi
- [ ] Sıfır hardcoded hex (bileşenlerde)
- [ ] focusMode kullanılıyor (osymMode değil)
- [ ] ROUTES.QUICK_SCAN var, ROUTES.SURVIVAL yok
- [ ] "Tebrikler!", "Harika!" metinleri yok
- [ ] ActivityHeatmap kullanılıyor (streak/fire emoji yok)
- [ ] "Emin Ama Yanlış" kullanılıyor (Hiperdüzeltme değil)
- [ ] "Veri Yönetimi" kullanılıyor (DANGER ZONE değil)