# Expo Router Navigation Patterns

KPSS projesi için expo-router navigasyon rehberi.

---

## Frontmatter
```yaml
---
name: expo-router-navigation
description: Expo Router navigasyon pattern'leri, deep linking, tab/stack yönetimi
triggers:
  - expo-router
  - navigation
  - router.push
  - tabs
  - stack
  - deep link
---
```

---

## 1. KPSS Navigation Yapısı

```
app/
├── _layout.tsx              # Root layout
├── (tabs)/                  # Tab bar (4 tab)
│   ├── _layout.tsx         # Tab layout
│   ├── index.tsx           # Ana sayfa (Home)
│   ├── practice.tsx        # Soru çözüm
│   ├── review.tsx          # Tekrar
│   └── stats.tsx           # İstatistik
├── question/
│   └── [id].tsx            # Soru detay (stack)
├── topic/
│   └── [id].tsx            # Konu detay (stack)
├── exam/
│   ├── setup.tsx           # Sınav kurulumu
│   ├── active.tsx          # Aktif sınav
│   └── result/
│       └── [id].tsx        # Sınav sonucu
└── modal/
    └── settings.tsx        # Modal ekran
```

---

## 2. Root Layout

```tsx
// app/_layout.tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/providers/AuthProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 dakika
      gcTime: 1000 * 60 * 60 * 24, // 24 saat
      retry: 2,
      networkMode: 'offlineFirst',
    },
  },
});

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <StatusBar style="auto" />
          <Stack
            screenOptions={{
              headerStyle: {
                backgroundColor: '#F8F9FA',
              },
              headerTintColor: '#007AFF',
              headerTitleStyle: {
                fontWeight: '600',
              },
              headerShadowVisible: false,
              animation: 'slide_from_right',
            }}
          >
            {/* Tabs - headerShown: false */}
            <Stack.Screen
              name="(tabs)"
              options={{ headerShown: false }}
            />

            {/* Stack screens */}
            <Stack.Screen
              name="question/[id]"
              options={{
                title: 'Soru',
                headerBackTitle: 'Geri',
              }}
            />

            <Stack.Screen
              name="topic/[id]"
              options={{
                title: 'Konu',
                headerBackTitle: 'Geri',
              }}
            />

            {/* Exam screens - full screen */}
            <Stack.Screen
              name="exam/setup"
              options={{
                title: 'Sınav Ayarları',
                presentation: 'card',
              }}
            />

            <Stack.Screen
              name="exam/active"
              options={{
                headerShown: false,
                presentation: 'fullScreenModal',
                gestureEnabled: false, // Sınav sırasında geri yasak
              }}
            />

            <Stack.Screen
              name="exam/result/[id]"
              options={{
                title: 'Sonuç',
                headerBackTitle: 'Kapat',
                gestureEnabled: true,
              }}
            />

            {/* Modals */}
            <Stack.Screen
              name="modal/settings"
              options={{
                presentation: 'modal',
                title: 'Ayarlar',
                headerLeft: () => (
                  <TouchableOpacity onPress={() => router.back()}>
                    <Text style={{ color: '#007AFF' }}>Kapat</Text>
                  </TouchableOpacity>
                ),
              }}
            />
          </Stack>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
```

---

## 3. Tab Layout

```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import * as Haptics from 'expo-haptics';

// Tab bar icon component
function TabBarIcon({ name, color, focused }) {
  const icons = {
    home: '🏠',
    practice: '📝',
    review: '🔄',
    stats: '📊',
  };

  return (
    <View style={styles.iconContainer}>
      <Text style={{ fontSize: focused ? 26 : 24 }}>{icons[name]}</Text>
      {focused && (
        <Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
      )}
    </View>
  );
}

export default function TabLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: 85, // 49 + 36 (home indicator)
          paddingBottom: 30,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
        headerShown: false,
        // Tab değiştiğinde haptic feedback
        tabBarButton: (props) => (
          <Tabs TabBarButton={props}>
            {props.children}
          </Tabs>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Ana Sayfa',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="home" color={color} focused={focused} />
          ),
          tabBarBadge: 0, // Optional badge
        }}
      />

      <Tabs.Screen
        name="practice"
        options={{
          title: 'Soru Çöz',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="practice" color={color} focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="review"
        options={{
          title: 'Tekrar',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="review" color={color} focused={focused} />
          ),
          // Tekrar yoksa badge göster
          tabBarBadgeStyle: {
            backgroundColor: '#FF3B30',
          },
        }}
      />

      <Tabs.Screen
        name="stats"
        options={{
          title: 'İstatistik',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="stats" color={color} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
```

---

## 4. Programmatic Navigation

### Temel Navigasyon
```tsx
import { router, useRouter } from 'expo-router';

// Push (stack'e ekle)
router.push('/question/123');

// Replace (mevcut ekranı değiştir)
router.replace('/exam/active');

// Back (geri git)
router.back();

// Dismiss (modal kapat)
router.dismiss();

// Dismiss all (tüm stack'i temizle)
router.dismissAll();
```

### Parametre ile Navigate
```tsx
// Obje ile param
router.push({
  pathname: '/question/[id]',
  params: { id: '123', fromTab: 'practice' },
});

// URL string ile
router.push('/exam/result/456?retry=true');
```

### Query Parameters
```tsx
// URL: /exam/result/123?retry=true
import { useLocalSearchParams } from 'expo-router';

function ResultScreen() {
  const { id, retry } = useLocalSearchParams<{
    id: string;
    retry?: string;
  }>();

  const handleRetry = () => {
    router.push({
      pathname: '/exam/active',
      params: { retry: id }, // Parametre geçir
    });
  };

  return (
    <View>
      <Text>Sınav Sonucu: {id}</Text>
      {retry && <Text>Tekrar deneme aktif</Text>}
      <Button title="Tekrar Dene" onPress={handleRetry} />
    </View>
  );
}
```

---

## 5. Dynamic Routes

### Soru Detay Route
```tsx
// app/question/[id].tsx
import { useLocalSearchParams, Stack } from 'expo-router';
import { useQuestion } from '@/hooks/useQuestion';

export default function QuestionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: question, isLoading } = useQuestion(parseInt(id, 10));

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <Stack.Screen
      options={{
        title: `Soru #${question?.number || id}`,
        headerRight: () => (
          <TouchableOpacity
            onPress={() => router.push(`/question/${id}/report`)}
          >
            <Text style={{ color: '#007AFF' }}>Şikayet Et</Text>
          </TouchableOpacity>
        ),
      }}
    />
  );
}
```

### Nested Dynamic Routes
```tsx
// app/exam/result/[id].tsx
// URL: /exam/result/123
import { useLocalSearchParams, Stack } from 'expo-router';

export default function ExamResultScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Stack.Screen
      options={{
        title: 'Sınav Sonucu',
        headerBackTitle: 'Kapat',
        headerRight: () => (
          <TouchableOpacity
            onPress={() => router.push(`/exam/result/${id}/share`)}
          >
            <Text style={{ color: '#007AFF' }}>Paylaş</Text>
          </TouchableOpacity>
        ),
      }}
    />
  );
}
```

---

## 6. Deep Linking

### Linking Config
```tsx
// app/_layout.tsx
import { Link, LinkingOptions } from 'expo-router';

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['kpss://', 'https://kpss.app'],
  config: {
    screens: {
      // Tabs
      '(tabs)': {
        screens: {
          index: 'home',
          practice: 'practice',
          review: 'review',
          stats: 'stats',
        },
      },
      // Stack screens
      'question/[id]': 'question/:id',
      'topic/[id]': 'topic/:id',
      // Exam
      'exam/setup': 'exam/setup',
      'exam/active': 'exam/active',
      'exam/result/[id]': 'exam/result/:id',
      // Modal
      'modal/settings': 'settings',
    },
  },
};

export default function RootLayout() {
  return (
    <Stack linking={linking}>
      {/* ... */}
    </Stack>
  );
}
```

### Deep Link Örnekleri
```bash
# Ana sayfa
kpss://home
https://kpss.app/home

# Soru detay
kpss://question/123
https://kpss.app/question/123

# Sınav sonucu
kpss://exam/result/456
https://kpss.app/exam/result/456

# Settings modal
kpss://settings
https://kpss.app/settings
```

---

## 7. Navigation State Yönetimi

### Tab Stack State Koruma
```tsx
// Tab stack'ini korumak için
// (tabs)/index.tsx

import { useEffect, useRef } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function HomeStack() {
  const navigationRef = useRef(null);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="QuestionDetail" component={QuestionDetailScreen} />
      <Stack.Screen name="TopicDetail" component={TopicDetailScreen} />
    </Stack.Navigator>
  );
}
```

### Global Navigation State
```tsx
// hooks/useGlobalNavigation.ts
import { useRouter, useRootRouter } from 'expo-router';

export function useGlobalNavigation() {
  const router = useRouter();

  const navigateToExam = (config?: ExamConfig) => {
    router.push({
      pathname: '/exam/active',
      params: config || {},
    });
  };

  const navigateToResult = (resultId: number) => {
    router.push(`/exam/result/${resultId}`);
  };

  const navigateToQuestion = (questionId: number, fromTab?: string) => {
    router.push({
      pathname: '/question/[id]',
      params: { id: questionId, from: fromTab || 'home' },
    });
  };

  return {
    navigateToExam,
    navigateToResult,
    navigateToQuestion,
  };
}
```

---

## 8. Back Handler

### Sınavda Geri Butonu Yasaklama
```tsx
// app/exam/active.tsx
import { useRouter, useLocalSearchParams } from 'expo-router';
import { BackHandler, Alert } from 'react-native';

export default function ExamActiveScreen() {
  const router = useRouter();
  const { duration, questionCount } = useLocalSearchParams();

  // Sınav sırasında geri basılırsa uyar
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        Alert.alert(
          'Sınavdan Çık?',
          'Sınavınız yarıda kalacak ve cevaplarınız kaybolacak.',
          [
            { text: 'Kal', style: 'cancel' },
            {
              text: 'Çık',
              style: 'destructive',
              onPress: () => {
                router.replace('/(tabs)');
              },
            },
          ]
        );
        return true; // Gesture engelle
      }
    );

    return () => backHandler.remove();
  }, []);

  return (
    <View>
      <ExamTimer initialSeconds={duration * 60} />
      <QuestionList />
    </View>
  );
}
```

---

## 9. Verification Checklist

### Navigation Code Review
- [ ] `router.push` yerine `router.replace` kullanıldığında emin misin?
- [ ] Tab stack'ler korunuyor mu (state reset edilmiyor)?
- [ ] Deep link URL'leri doğru mu?
- [ ] Geri butonu "dismiss" yerine "back" mi?
- [ ] Modal dismiss'de `router.back()` çalışıyor mu?
- [ ] Sınav ekranında gesture/geri engelli mi?
- [ ] `useLocalSearchParams` tip güvenli mi?

### Routing Pattern Kontrolü
- [ ] Dinamik route'lar için `[id]` naming kullanıldı mı?
- [ ] Gruplama için `(tabs)` parantez kullanıldı mı?
- [ ] `_layout.tsx` her seviyede mevcut mu?

---

**İlgili Dosyalar:**
- `.agent/rules/performance.md` — FlatList optimizasyonu
- `.agent/knowledge/mobile-design.md` — Touch target, thumb zone

**Versiyon:** 2.0
**Son Güncelleme:** 2026-05-11