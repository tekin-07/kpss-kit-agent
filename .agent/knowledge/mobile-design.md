# Mobile Design Patterns — KPSS Özel

**Status:** active
**Güncelleme:** 2026-05-11

KPSS projesi için React Native / Expo mobil tasarım rehberi.

---

## 1. Mobile Feasibility & Risk Index (MFRI)

Her mobil özellik için değerlendirme yap:

| Boyut | Soru | Puan |
|-------|------|------|
| **Platform Clarity** | Hedef platform (iOS/Android) tanımlı mı? | 1-5 |
| **Interaction Complexity** | Gesture ve flow karmaşıklığı | 1-5 |
| **Performance Risk** | Liste, animasyon, ağır state var mı? | 1-5 |
| **Offline Dependence** | Ağ olmadan çalışır mı? | 1-5 |
| **Accessibility Risk** | Motor/görsel erişilebilirlik etkilenir mi? | 1-5 |

**MFRI = (Platform Clarity + Accessibility Readiness) - (Interaction Complexity + Performance Risk + Offline Dependence)**

| Skor | Anlam | Aksiyon |
|------|-------|--------|
| 6-10 | Güvenli | Normal devam |
| 3-5 | Orta | Performans + UX validasyonu ekle |
| 0-2 | Riskli | Etkileşimleri basitleştir |
| < 0 | Tehlikeli | Uygulamadan önce yeniden tasarla |

---

## 2. Touch Target Boyutları

**ZORUNLU minimum boyutlar:**

| Platform | Minimum | Önerilen |
|----------|---------|----------|
| iOS | 44pt × 44pt | 48pt+ |
| Android | 48dp × 48dp | 56dp+ |
| WCAG | 44px × 44px | 8px+ aralık |

**KPSS için örnek:**
```tsx
// ✅ DOĞRU: Touch target yeterli
<TouchableOpacity
  style={styles.button}
  onPress={handlePress}
  accessibilityRole="button"
  accessibilityLabel="Sınavı başlat"
>
  <Text style={styles.buttonText}>Sınavı Başlat</Text>
</TouchableOpacity>

// Button style
const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    minWidth: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
  }
});
```

---

## 3. Thumb Zone Yerleşimi

```
┌─────────────────────────────────┐
│ STRETCH (üst) → Geri, Ayarlar   │
│ OK (üst-orta) → Geri, Üst menu  │
│ EASY (alt) → Ana CTA, Tab bar   │
└─────────────────────────────────┘
```

**KPSS yerleşim önerileri:**

| Alan | Öğeler | Neden |
|------|--------|-------|
| **Üst (stretch)** | Geri butonu, başlık | Seyrek kullanım |
| **Orta** | İçerik, soru kartları | Ana odak alanı |
| **Alt (easy)** | Ana CTA (Sınavı Başlat), Tab bar | Sık kullanım |

---

## 4. KPSS Ekran Önerileri

### Ana Sayfa (Home Tab)
```tsx
// ✅ DOĞRU: Primary CTA altta
<View style={styles.container}>
  <Header title="KPSS Önlisans" />
  <ScrollView contentContainerStyle={styles.content}>
    <QuickStats cards={stats} />
    <DailyReviewCard review={todayReview} />
    <SubjectProgress subjects={subjects} />
  </ScrollView>
  <View style={styles.footer}>
    <PrimaryButton
      title="Sınavı Başlat"
      onPress={handleStartExam}
      style={styles.ctaButton}
    />
  </View>
</View>

// ❌ YANLIŞ: CTA üstte (erişilemez)
<View>
  <PrimaryButton title="Sınavı Başlat" /> // Üstte!
  <Content />
</View>
```

### Soru Kartı
```tsx
// Touch target kontrolü
const QuestionCard: React.FC<QuestionCardProps> = ({ question, onSelect }) => {
  return (
    <TouchableOpacity
      onPress={() => onSelect(question.id)}
      style={styles.card}
      // Erişilebilirlik
      accessibilityRole="button"
      accessibilityLabel={`Soru ${question.id}: ${question.text.substring(0, 50)}`}
      accessibilityState={question.selected ? { selected: true } : {}}
    >
      <QuestionNumber number={question.number} />
      <QuestionText text={question.text} />
      <AnswerOptions options={question.options} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    minHeight: 80, // Touch target için
    padding: 16,
    marginVertical: 4,
  }
});
```

---

## 5. Navigation Patterns (KPSS)

### Tab Bar (Ana navigasyon)
```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          height: 80, // iOS: 49pt + home indicator
          paddingBottom: 20,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Ana Sayfa',
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="practice"
        options={{
          title: 'Soru Çöz',
          tabBarIcon: ({ color }) => <QuestionIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="review"
        options={{
          title: 'Tekrar',
          tabBarIcon: ({ color }) => <RepeatIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: 'İstatistik',
          tabBarIcon: ({ color }) => <ChartIcon color={color} />,
        }}
      />
    </Tabs>
  );
}
```

### Stack Navigation
```tsx
// KPSS stack yapısı
const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerBackTitle: 'Geri', // iOS geri butonu
        headerTintColor: '#007AFF',
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="(tabs)"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="question/[id]"
        options={{
          title: 'Soru Detayı',
          headerBackTitle: 'Geri',
        }}
      />
      <Stack.Screen
        name="exam/active"
        options={{
          title: 'Sınav',
          headerShown: false, // Tam ekran
          gestureEnabled: false, // Sınav sırasında geri swipe yasak
        }}
      />
    </Stack.Navigator>
  );
}
```

---

## 6. Platform-Specific UI

### iOS — Safe Area
```tsx
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function ScreenWithSafeArea({ children }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={{
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    }}>
      {children}
    </View>
  );
}
```

### Android — Material Ripple
```tsx
import { AndroidNativeProps, Pressable } from 'react-native';

function MaterialButton({ title, onPress }) {
  return (
    <Pressable
      android_ripple={{ color: '#33007AFF' }}
      onPress={onPress}
      style={styles.button}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}
```

---

## 7. Animation Performance

### Native Driver Zorunlu
```tsx
// ✅ DOĞRU: useNativeDriver: true
Animated.timing(scale, {
  toValue: 1,
  duration: 200,
  useNativeDriver: true, // transform, opacity
});

// ❌ YANLIŞ: useNativeDriver: false (JS thread blocking)
Animated.timing(width, {
  toValue: 200,
  duration: 200,
  useNativeDriver: false, // Layout değişikliği
});
```

### Reanimated Kullanımı
```tsx
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

function PressableCard({ children, onPress }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPressIn={() => { scale.value = withSpring(0.95); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      onPress={onPress}
    >
      <Animated.View style={animatedStyle}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
```

---

## 8. Offline-First UI

### Cache-First Pattern
```tsx
function useCachedData<T>(key: string, fetchFn: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Önce cache'den oku
    const cached = getFromCache<T>(key);
    if (cached) {
      setData(cached);
      setLoading(false);
    }

    // Sonra network'ten güncelle
    fetchFn().then(fresh => {
      setToCache(key, fresh);
      setData(fresh);
    }).catch(() => {
      // Offline: cached data kullanılır
    }).finally(() => {
      setLoading(false);
    });
  }, [key]);

  return { data, loading };
}
```

---

## 9. Haptic Feedback (KPSS)

```tsx
import * as Haptics from 'expo-haptics';

function KPSSHaptics() {
  // Soru seçimi
  const onSelectAnswer = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  // Doğru cevap
  const onCorrectAnswer = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  // Yanlış cevap
  const onWrongAnswer = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  };

  // Sınav tamamlandı
  const onExamComplete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };
}
```

---

## 10. Mobile Design Checklist

### Her Ekran İçin
- [ ] Tüm touch target'lar ≥ 44-48px?
- [ ] Primary CTA thumb zone'da mı (alt)?
- [ ] iOS: Safe area var mı?
- [ ] Android: Ripple effect var mı?
- [ ] Error recovery (retry) gösteriliyor mu?
- [ ] Loading state var mı?
- [ ] Haptic feedback uygun mu?

### Performans İçin
- [ ] FlatList keyExtractor tanımlı mı?
- [ ] Memoization yapılmış mı (React.memo)?
- [ ] Native driver animation kullanılıyor mu?
- [ ] Lazy loading (React.lazy) uygulanmış mı?
- [ ] Bundle size optimize mi (direct import)?

### Erişilebilirlik İçin
- [ ] accessibilityLabel tanımlı mı?
- [ ] accessibilityRole doğru mu?
- [ ] Renk kontrastı yeterli mi (4.5:1)?
- [ ] Font scaling (sp units) destekleniyor mu?

---

**Kaynak:** [antigravity-awesome-skills/mobile-design](https://github.com/sickn33/antigravity-awesome-skills/tree/main/skills/mobile-design)

**Versiyon:** 2.0
**Son Güncelleme:** 2026-05-11