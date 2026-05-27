# Kod Kalitesi Kuralları

## Temel İlkeler

### 1. Tek Sorumluluk (Single Responsibility)
```
✅ DOĞRU: Her fonksiyon tek bir şey yapar
❌ YANLIŞ: "her şeyi yapan" fonksiyonlar

KPSS Örneği:
✅ calculateNet(correct, wrong) → sadece net hesaplar
❌ calculateNet(correct, wrong, updateProgress, showAlert) → çok sorumluluk
```

### 2. Error Handling
```
✅ DOĞRU: Tüm async işlemler try-catch ile sarılı
❌ YANLIŞ: try-catch yok veya catchesiz throw

Doğru örnek:
async function getQuestion(id: number): Promise<Question | null> {
  try {
    return await questionRepo.getById(id);
  } catch (e) {
    console.error('getQuestion:', e);
    return null;
  }
}

❌ Yanlış örnek:
async function getQuestion(id: number) {
  return await questionRepo.getById(id); // hata yönetimi yok
}
```

### 3. Tip Güvenliği
```
✅ DOĞRU: TypeScript tip tanımları eksiksiz
❌ YANLIŞ: any kullanımı, eksik tipler

KPSS Örneği:
✅ interface UserProgress { id: number; questionId: number; isCorrect: number; }
❌ interface UserProgress { id: any; data: any } // tip kaybı
```

### 4. State Yönetimi
```
✅ DOĞRU: State güncellemeleri predictable patterns ile
❌ YANLIŞ: Mutation, yanlış closure kullanımı

Doğru (timer için):
setRemainingSeconds(prev => prev - 1);

Yanlış:
setRemainingSeconds(seconds - 1); // stale closure riski
```

## Performans Kuralları

### FlatList Optimizasyonu
```
✅ ZORUNLU: Tüm FlatList'ler için:
- keyExtractor: benzersiz string döndürmeli
- removeClippedSubviews: true
- maxToRenderPerBatch: 10
- windowSize: 5
```

### Memory Leaks Önleme
```
✅ ZORUNLU:
- setInterval → useEffect return'ünde clearInterval
- BackHandler → subscription.remove()
- Animations → loopRef.current?.stop()

❌ Unutulursa: Bellek sızıntısı, performans düşüşü
```

### Re-render Optimizasyonu
```
✅ DOĞRU:
- useCallback: event handler'lar için
- useMemo: pahalı hesaplamalar için
- React.memo: Pure component'ler için

❌ Aşırı kullanma:
- Her küçük fonksiyon için useCallback (overhead)
- Gereksiz memo'lar (maintenance zorluğu)
```

## Test Edilebilirlik

### Bağımsızlık
```
✅ DOĞRU: Her fonksiyon bağımsız test edilebilir
❌ YANLIŞ: Internal state'e bağımlı, mock'u zor

KPSS Örneği:
✅ Repository'ler: db injection ile test edilebilir
✅ Utils: calculateNet(10, 4) === 9 → kolay test
```

### Mock Kullanımı
```
✅ DOĞRU: Test için db mock'ları kullan
❌ YANLIŞ: Gerçek veritabanı ile test

interface Database {
  getFirstAsync: <T>(sql: string, params?: any[]) => Promise<T | null>;
  runAsync: (sql: string, params?: any[]) => Promise<any>;
}

// Test'te mock Database ile test
const mockDb = {
  getFirstAsync: async () => ({ id: 1 }),
  runAsync: async () => ({})
};
```

## Refactoring Kuralları

### Ne Zaman Refactor Etmeli
```
✅ Evet:
- Aynı kod 3+ yerde tekrar ediyor ve değişiklik gerekiyor
- Bir fonksiyon 100+ satır oldu
- Karmaşık nested logic açılması zor

❌ Hayır:
- "Daha temiz olur" hissiyle (over-engineering)
- Sadece naming değişikliği
- Feature geliştirme içinde refactor (ayrı commit olmalı)
```

### Refactor Commit'i Ayrı Olmalı
```
✅ DOĞRU:
- feat: soru ekleme (feature commit)
- refactor: calculateNet utility extraction (refactor commit)

❌ YANLIŞ:
- feat: soru ekleme + refactor + debug kodu (karışık commit)
```

## Code Review Beklentileri

### Otomatik Kontroller
```bash
# Her commit öncesi çalıştır
npx tsc --noEmit    # TypeScript kontrolü
npm run lint        # ESLint kontrolü (varsa)
```

### Manuel Kontroller
- [ ] Fonksiyon başına satır: max ~50 (kritik fonksiyonlar hariç)
- [ ] Nesting seviyesi: max 3-4
- [ ] Parametre sayısı: max 5 (overload veya options object kullan)
- [ ] Magic numbers: constants'a çıkarılmalı