# Bug: Timer Bellek Sızıntısı

**Tarih:** 2026-05-09
**Status:** active
**Bulundu:** useExam.ts
**Durum:** Düzeltildi ✅

## Ön Koşul

1. Sınav aktif ekranında kullanıcı başka sayfaya gidiyor
2. Geri dönüyor
3. Timer 2 kez çalışıyor veya 2x hızda countdown yapıyor

## Belirti

- `remainingSeconds` her 0.5 saniyede bir azalıyor (2x hız)
- Eski timer interval'i temizlenmemiş
- Bellek sızıntısı ve performans düşüşü

## Kök Neden

`useEffect` içinde `setInterval` kuruluyor ama cleanup yapılmıyor:

```typescript
// ❌ Yanlış — cleanup yok
useEffect(() => {
  const interval = setInterval(() => {
    setRemainingSeconds(prev => prev - 1);
  }, 1000);
  // return yok!
}, []);
```

## Düzeltme

```typescript
// ✅ Doğru — cleanup return
useEffect(() => {
  const interval = setInterval(() => {
    setRemainingSeconds(prev => prev - 1);
  }, 1000);

  return () => clearInterval(interval); // cleanup
}, []);
```

## Örnek (useExam.ts)

```typescript
const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

const startTimer = useCallback((totalSeconds: number) => {
  if (timerRef.current) {
    clearInterval(timerRef.current); // önceki temizle
    timerRef.current = null;
  }

  setRemainingSeconds(totalSeconds);
  timerRef.current = setInterval(() => {
    setRemainingSeconds(prev => {
      if (prev <= 1) {
        clearInterval(timerRef.current!);
        timerRef.current = null;
        return 0;
      }
      return prev - 1;
    });
  }, 1000);
}, []);

useEffect(() => () => clearInterval(timerRef.current), []);
```

## Tekrarı Önlemek İçin

1. **Standart kural:** Her `setInterval` için `clearInterval` cleanup yaz
2. **Linter kuralı:** (varsa) `setInterval` + `useEffect` kombinasyonu için uyarı
3. **Code review:** Timer kullanan dosyalarda cleanup kontrolü

## Etkilenen Dosyalar

- `src/hooks/useExam.ts` ✅ Düzeltildi
- `src/components/Timer.tsx` ✅ Temiz (Animated API, farklı pattern)