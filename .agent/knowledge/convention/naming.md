# Convention: Dosya ve Değişken Adlandırma

**Tarih:** 2026-05-09
**Status:** active
**Kategori:** convention

## Dosya Adlandırma Kuralları

### React Components
```
✅ DOĞRU: PascalCase.tsx
❌ YANLIŞ: camelCase.tsx, kebab-case.tsx

Örnekler:
✅ QuestionCard.tsx
✅ SubjectChip.tsx
✅ ProgressBar.tsx
```

### Hooks
```
✅ DOĞRU: camelCase.ts (use öneki ile)
❌ YANLIŞ: PascalCase.ts, kebab-case.ts

Örnekler:
✅ useExam.ts
✅ useQuestions.ts
✅ useDatabase.ts
```

### Repository Sınıfları
```
✅ DOĞRU: PascalCase.ts (Repository soneki)
❌ YANLIŞ: camelCase.ts, _repository.ts

Örnekler:
✅ QuestionRepository.ts
✅ ProgressRepository.ts
✅ ExamRepository.ts
```

### Utils ve Helpers
```
✅ DOĞRU: camelCase.ts
❌ YANLIŞ: PascalCase.ts, snake_case.ts

Örnekler:
✅ formatUtils.ts
✅ dateUtils.ts
✅ stemUtils.ts
```

### Constants
```
✅ DOĞRU: UPPER_SNAKE_CASE.ts veya camelCase.ts
❌ YANLIŞ: lower_snake_case.ts

Örnekler:
✅ ROUTES.ts (Route tanımları)
✅ SUBJECTS.ts (KPSS dersleri)
✅ examConfig.ts (sınav ayarları)
```

### Style Dosyaları
```
✅ DOĞRU: componentName.styles.ts
❌ YANLIŞ: styles.ts (genel)

Örnekler:
✅ QuestionCard.styles.ts
✅ SettingsSheet.styles.ts
```

## Değişken Adlandırma

### Genel Değişkenler
```
✅ camelCase
❌ Hungarian notation (strName, iCount)

Örnekler:
✅ const questionCount = 10;
✅ const userProgress = getProgress();
❌ const strQuestion = "...";
❌ const iCount = 10;
```

### Sabitler
```
✅ UPPER_SNAKE_CASE (const)
❌ camelCase

Örnekler:
✅ const MAX_RETRIES = 3;
✅ const API_URL = "https://...";
❌ const maxRetries = 3;
```

### Tip Tanımları
```
✅ PascalCase (interface, type, enum)
❌ camelCase

Örnekler:
✅ interface UserProgress
✅ type ConfidenceLevel = "HIGH" | "MEDIUM" | "LOW"
✅ enum Subject { TURKISH, MATH, HISTORY }
```

### Event Handlers
```
✅ handle + Action formatı
❌ on + Action (React component prop olarak OK)

Örnekler:
✅ const handleSubmit = () => {...}
✅ const handleSelectAnswer = (letter: string) => {...}
❌ const submitForm = () => {...}
```

### State Değişkenleri
```
✅ useState<type> formatı
❌ state değişkeni tek başına

Örnekler:
✅ const [examResult, setExamResult] = useState<MockExam | null>(null);
✅ const [isLoading, setIsLoading] = useState(false);
❌ const result = useState(null);
```

## KPSS Projesi Özel Kuralları

### Ders Anahtar Kelimeleri
```
✅ BÜYÜK HARF: TURKISH, MATH, HISTORY, GEOGRAPHY, CITIZENSHIP, CURRENT_EVENTS
❌ lowercase: turkish, math
❌ Title Case: Turkish, Math
```

### Dosya Konumları
```
✅ app/(tabs)/ → Tab sayfaları
✅ app/question/[id].tsx → Dinamik route
✅ src/components/ → Paylaşılan bileşenler
✅ src/hooks/ → Custom hooks
✅ src/repositories/ → Veri erişimi
❌ components/ → src/ dışında bileşen
```

## Import Sıralaması

```typescript
// 1. React
import React, { useState, useEffect } from 'react';

// 2. React Native / Expo
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';

// 3. Third-party
import { MaterialCommunityIcons } from '@expo/vector-icons';

// 4. Internal (src/ içinden)
import { useTheme } from '../theme';
import { ROUTES } from '../constants/routes';

// 5. Types
import type { Question, UserProgress } from '../types';
```

## Özet Tablo

| Tür | Format | Örnek |
|-----|--------|-------|
| Component | PascalCase.tsx | QuestionCard.tsx |
| Hook | camelCase.ts | useExam.ts |
| Repository | PascalCase.ts | QuestionRepository.ts |
| Utils | camelCase.ts | formatUtils.ts |
| Constant | UPPER_SNAKE_CASE | MAX_RETRIES |
| Type | PascalCase | UserProgress |
| Variable | camelCase | questionCount |
| Event Handler | handle + Action | handleSubmit |