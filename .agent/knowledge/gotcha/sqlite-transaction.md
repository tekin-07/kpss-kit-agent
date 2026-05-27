# Gotcha: SQLite withTransactionAsync Rollback Davranışı

**Tarih:** 2026-05-09
**Status:** active
**Kaynak:** expo-sqlite dokümantasyonu

## Tuzak

`withTransactionAsync` içinde oluşan hatalar sessizce yutulabilir.
try-catch ile yakalanıp sadece loglanırsa transaction commit edilmeye devam eder.

## Detay

```typescript
// ❌ Yanlış — hata sessizce geçiyor
await db.withTransactionAsync(async () => {
  try {
    // bazı işlemler
  } catch (e) {
    console.error('Hata:', e); // sadece log, transaction devam ediyor
  }
}); // transaction commit edildi!

// ✅ Doğru — hata rollback'e neden oluyor
await db.withTransactionAsync(async () => {
  if (somethingWentWrong) {
    throw new Error('Zorunlu rollback'); // veya hata fırlat
  }
  // başarılı işlemler
});
```

## Çözüm

1. **Hata durumunda re-throw:**
```typescript
await db.withTransactionAsync(async () => {
  try {
    // işlemler
  } catch (e) {
    console.error('Hata:', e);
    throw e; // veya yeni hata fırlat
  }
});
```

2. **Manuel kontrol:**
```typescript
let success = false;
await db.withTransactionAsync(async () => {
  // işlemler
  success = true;
});

if (!success) {
  // rollback işlemleri veya kullanıcıya bildirim
}
```

3. **Result kontrolü:**
```typescript
const result = await db.withTransactionAsync(async () => {
  return await db.runAsync('INSERT INTO Exam ...');
});
if (!result || result.changes === 0) {
  throw new Error('Insert başarısız');
}
```

## KPSS'de Kullanım

`ExamRepository.createExam()` için:
```typescript
await this.db.withTransactionAsync(async () => {
  const result = await this.db.runAsync(
    'INSERT INTO MockExam ...',
    [...]
  );
  if (result.lastInsertRowId === 0) {
    throw new Error('Sınav oluşturulamadı'); // rollback tetikler
  }
});
```

## Önleme

- Her transaction içinde result kontrolü yap
- Hata varsa re-throw et
- Unit test ile rollback senaryolarını test et