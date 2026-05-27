# React Native Performans Kuralları

Vercel React Best Practices ve KPSS projesine özel optimizasyonlar.

---

## 1. Re-render Optimizasyonu

### useCallback / useMemo Kullanımı
```
✅ DOĞRU: Event handler'lar ve callback'ler için useCallback
❌ YANLIŞ: Her küçük fonksiyon için (overhead)

KPSS Örneği (Doğru):
const handleAnswer = useCallback((answerId: string) => {
  setSelectedAnswer(answerId);
}, []);

❌ Yanlış:
const handleAnswer = (answerId: string) => {
  setSelectedAnswer(answerId);
}; // Her render'da yeni referans
```

### useMemo Kullanımı
```
✅ DOĞRU: Pahalı hesaplamalar için
❌ YANLIŞ: Basit işlemler için (overhead)

KPSS Örneği (Doğru):
const filteredQuestions = useMemo(() => {
  return questions.filter(q => q.subject === selectedSubject);
}, [questions, selectedSubject]);

❌ Yanlış:
const isDark = useMemo(() => theme === 'dark', [theme]); // Çok basit
```

### React.memo Kullanımı
```
✅ DOĞRU: Pure component'ler için, re-render maliyeti yüksekse
❌ YANLIŞ: Her component için (props değişirse zaten render)

KPSS Örneği (Doğru):
const QuestionCard = React.memo(({ question, onSelect }: QuestionCardProps) => {
  return (
    <TouchableOpacity onPress={() => onSelect(question.id)}>
      <Text>{question.text}</Text>
    </TouchableOpacity>
  );
});
```

### State Güncelleme Pattern'leri
```
✅ DOĞRU: Functional update (stale closure önleme)
❌ YANLIŞ: Direct state value kullanımı

KPSS Örneği (Doğru):
setRemainingSeconds(prev => prev - 1);

❌ Yanlış:
setRemainingSeconds(seconds - 1); // Stale closure riski
```

---

## 2. FlatList Optimizasyonu

### Zorunlu Props
```typescript
<FlatList
  data={questions}
  keyExtractor={(item) => item.id.toString()}
  getItemLayout={(_, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  })}
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  windowSize={5}
  initialNumToRender={10}
/>
```

### Optimized QuestionList Örneği
```typescript
// KPSS için optimize FlatList
const QuestionList: React.FC<{ questions: Question[] }> = React.memo(({ questions }) => {
  const keyExtractor = useCallback((item: Question) => item.id.toString(), []);

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: 80,
      offset: 80 * index,
      index,
    }),
    []
  );

  const renderItem = useCallback(({ item }: { item: Question }) => (
    <QuestionCard question={item} />
  ), []);

  return (
    <FlatList
      data={questions}
      keyExtractor={keyExtractor}
      getItemLayout={getItemLayout}
      renderItem={renderItem}
      removeClippedSubviews={true}
      maxToRenderPerBatch={10}
      windowSize={5}
    />
  );
});
```

---

## 3. Memory Leak Önleme

### Timer Cleanup (KPSS Sınav Ekranı İçin)
```typescript
// ✅ DOĞRU
useEffect(() => {
  const timer = setInterval(() => {
    setRemaining(prev => prev - 1);
  }, 1000);

  return () => clearInterval(timer); // Cleanup!
}, []);

// ❌ YANLIŞ
useEffect(() => {
  const timer = setInterval(() => {
    setRemaining(prev => prev - 1);
  }, 1000);
  // Cleanup yok = Bellek sızıntısı
}, []);
```

### BackHandler Cleanup
```typescript
// ✅ DOĞRU
useEffect(() => {
  const backHandler = BackHandler.addEventListener(
    'hardwareBackPress',
    handleBackPress
  );

  return () => backHandler.remove(); // Cleanup!
}, []);

// ❌ YANLIŞ
useEffect(() => {
  BackHandler.addEventListener('hardwareBackPress', handleBackPress);
  // Cleanup yok
}, []);
```

### Animation Cleanup
```typescript
// ✅ DOĞRU
useEffect(() => {
  const animation = Animated.timing(scale, {
    toValue: 1,
    duration: 300,
    useNativeDriver: true,
  });

  animation.start();

  return () => animation.stop(); // Cleanup!
}, []);
```

---

## 4. Async / Parallel Patterns

### Promise.all Kullanımı
```typescript
// ✅ DOĞRU: Paralel veri çekme
const loadExamData = async () => {
  const [questions, settings, progress] = await Promise.all([
    questionRepo.getBySubject(selectedSubject),
    settingsRepo.get(),
    progressRepo.getUserProgress()
  ]);

  return { questions, settings, progress };
};

// ❌ YANLIŞ: Sıralı (waterfall)
const loadExamData = async () => {
  const questions = await questionRepo.getBySubject(selectedSubject);
  const settings = await settingsRepo.get(); // İlk beklemeyi bekle
  const progress = await progressRepo.getUserProgress(); // İkincisini bekle
  return { questions, settings, progress };
};
```

### Koşul Kontrolü Önce
```typescript
// ✅ DOĞRU
const fetchData = async () => {
  if (!isNetworkEnabled) {
    return cachedData; // Sync, pahalı await yok
  }

  const data = await api.fetch(); // Sadece gerekliyse await
  return data;
};
```

---

## 5. Bundle Boyutu Optimizasyonu

### Barrel Import'tan Kaçınma
```typescript
// ❌ YANLIŞ: Barrel import (tüm path'leri yükler)
import { Button, Card, Input, Modal } from '@/components';

// ✅ DOĞRU: Direct import
import Button from '@/components/Button';
import Card from '@/components/Card';
```

### Dynamic Import
```typescript
// ✅ DOĞRU: Heavy component'leri lazy load
const ExamResult = React.lazy(() => import('./ExamResult'));

// ❌ YANLIŞ: Tüm component'leri direkt import
import ExamResult from './ExamResult';
```

### Native Driver Kullanımı
```typescript
// ✅ DOĞRU: Native driver performansı artırır
Animated.timing(scale, {
  toValue: 1,
  duration: 300,
  useNativeDriver: true, // JS thread'i değil, native thread
});

// ❌ YANLIŞ: JavaScript thread kullanımı
Animated.timing(scale, {
  toValue: 1,
  duration: 300,
  useNativeDriver: false, // Daha yavaş
});
```

---

## 6. Rendering Optimizasyonu

### Static JSX'i Component Dışında Tanımla
```typescript
// ✅ DOĞRU
const EMPTY_STATE = (
  <View style={styles.emptyContainer}>
    <Text>Henüz soru yok</Text>
  </View>
);

const QuestionList: React.FC<Props> = ({ questions }) => {
  if (questions.length === 0) {
    return EMPTY_STATE;
  }
  // ...
};
```

### Inline Component Tanımlama
```typescript
// ❌ YANLIŞ: Her render'da yeni component
const ParentComponent = () => {
  return <ChildComponent onPress={() => handlePress()} />;
};

// ✅ DOĞRU: Component dışında veya useCallback ile
const handlePress = useCallback(() => {
  // ...
}, []);

const ParentComponent = () => {
  return <ChildComponent onPress={handlePress} />;
};
```

---

## 7. KPSS Özel Performans Kontrolleri

### Exam Screen İçin
- [ ] Timer interval cleanup var mı?
- [ ] FlatList keyExtractor mevcut mu?
- [ ] Answer seçiminde re-render optimize mi?
- [ ] Sonuç hesaplaması useMemo ile mi?

### Question List İçin
- [ ] getItemLayout tanımlı mı?
- [ ] maxToRenderPerBatch ayarlanmış mı?
- [ ] removeClippedSubviews aktif mi?
- [ ] Memo edilmiş renderItem mı?

### Analytics Screen İçin
- [ ] Chart render'ı lazy mi?
- [ ] Heavy data işleme useMemo içinde mi?
- [ ] pagination/network optimization var mı?

---

## Code Review Checklist

```markdown
### Performans Kontrolü
- [ ] FlatList keyExtractor mevcut
- [ ] Timer cleanup yapılmış
- [ ] useCallback/useMemo doğru kullanılmış
- [ ] Promise.all paralel çagrrılarda kullanılmış
- [ ] Native driver kullanılmış ( Animated)
- [ ] Barrel import yok (direct imports)
- [ ] Inline component yok (dışarıda tanımlı)
```