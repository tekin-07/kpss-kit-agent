#!/usr/bin/env node
/**
 * CURRENT_TASK.yaml Validator
 * KPSS Agent Kit - Task tracking validation
 *
 * Bu script:
 * 1. YAML syntax kontrolü
 * 2. Zorunlu alan kontrolü
 * 3. Adım sırası doğrulama
 * 4. Bağımlılık kontrolü
 */

const fs = require('fs');
const path = require('path');

// YAML parser (inline - external dependency yok)
function parseYAML(content) {
  const result = {};
  const lines = content.split('\n');

  let currentSection = null;
  let inMultiline = false;
  let multilineKey = null;
  let multilineValue = [];

  for (const line of lines) {
    const trimmed = line.trim();

    // Boş satır
    if (!trimmed) continue;

    // Yorum satırı
    if (trimmed.startsWith('#')) continue;

    // Multiline value bitişi
    if (inMultiline) {
      if (trimmed === '' || (!trimmed.startsWith(' ') && !trimmed.startsWith('\t'))) {
        result[multilineKey] = multilineValue.join('\n');
        inMultiline = false;
        multilineKey = null;
        multilineValue = [];
      } else {
        multilineValue.push(trimmed.replace(/^[ \t]+/, ''));
        continue;
      }
    }

    // Multiline başlangıcı (|)
    if (trimmed.includes('|')) {
      const pipeIndex = trimmed.indexOf('|');
      const key = trimmed.substring(0, pipeIndex).trim().replace(':', '');
      if (trimmed.substring(pipeIndex + 1).trim() === '') {
        inMultiline = true;
        multilineKey = key;
        continue;
      }
    }

    // Section (--- ile)
    if (trimmed === '---') {
      currentSection = null;
      continue;
    }

    // Key-value çifti
    const colonIndex = trimmed.indexOf(':');
    if (colonIndex > 0) {
      const key = trimmed.substring(0, colonIndex).trim();
      let value = trimmed.substring(colonIndex + 1).trim();

      // Dizi değeri
      if (value === '') {
        // Sonraki satırları kontrol et
        continue;
      }

      // Sayısal değer
      if (!isNaN(value) && value !== '') {
        value = parseInt(value, 10);
      }

      // String değer
      result[key] = value;
    }
  }

  return result;
}

// Renkli çıktı
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function log(message, color = 'reset', prefix = '') {
  console.log(`${prefix}${colors[color]}${message}${colors.reset}`);
}

function logBox(message, color = 'blue') {
  const width = Math.min(message.length + 4, process.stdout.columns || 80);
  const border = '─'.repeat(width - 2);
  console.log(`${colors[color]}┌${border}┐${colors.reset}`);
  console.log(`${colors[color]}│ ${colors.reset}${message}${colors[color]} │${colors.reset}`);
  console.log(`${colors[color]}└${border}┘${colors.reset}`);
}

// Validation rules
const REQUIRED_FIELDS = ['version', 'lastUpdated', 'currentTask'];
const CURRENT_TASK_REQUIRED = ['part', 'step', 'title', 'status'];

// 33 adımlı plan tanımı
const VALID_STEPS = {
  1: { name: 'Proje Kurulumu', blockers: [], deps: [] },
  2: { name: 'Veritabanı Şeması', blockers: [1], deps: [1] },
  3: { name: 'Context ve Hooks', blockers: [2], deps: [2] },
  4: { name: 'Tab Bar ve Navigasyon', blockers: [3], deps: [3] },
  5: { name: 'Ana Sayfa ve Soru Çözüm', blockers: [4], deps: [4] },
  6: { name: 'Soru Detay Ekranı', blockers: [5], deps: [5] },
  7: { name: 'Konular Ekranı', blockers: [6], deps: [6] },
  8: { name: 'Tekrar Sistemi', blockers: [7], deps: [7] },
  9: { name: 'İstatistikler', blockers: [8], deps: [8] },
  10: { name: 'Onboarding', blockers: [9], deps: [9] },
  11: { name: 'Sınav Modülü Temeli', blockers: [10], deps: [10] },
  12: { name: 'Aktif Sınav Ekranı', blockers: [11], deps: [11] },
  13: { name: 'Sınav Sonuç Ekranı', blockers: [12], deps: [12] },
  14: { name: 'Sınav Geçmişi', blockers: [13], deps: [13] },
  15: { name: 'Konu Detay Ekranı', blockers: [14], deps: [14] },
  16: { name: 'Eşleştirme Oyunu', blockers: [15], deps: [15] },
  17: { name: 'Kullanıcı Ayarları', blockers: [16], deps: [16] },
  18: { name: 'Veritabanı Migration', blockers: [17], deps: [17] },
  19: { name: 'Repository v2.2', blockers: [18], deps: [18] },
  20: { name: 'Sınav UI İyileştirmeleri', blockers: [19], deps: [19] },
  21: { name: 'Analytics Dashboard', blockers: [20], deps: [20] },
  22: { name: 'UI İyileştirmeleri v2', blockers: [21], deps: [21] },
  23: { name: 'Push Bildirimleri', blockers: [22], deps: [22] },
  24: { name: 'Veri Export/Import', blockers: [23], deps: [23] },
  25: { name: 'Dark Mode Detaylı', blockers: [24], deps: [24] },
  26: { name: 'Performans Optimizasyonu', blockers: [25], deps: [25] },
  27: { name: 'Test Coverage Artırma', blockers: [26], deps: [26] },
  28: { name: 'Dokümantasyon', blockers: [27], deps: [27] },
  29: { name: 'Onboarding İyileştirmeleri', blockers: [28], deps: [28] },
  30: { name: 'Sosyal Özellikler', blockers: [29], deps: [29] },
  31: { name: 'A/B Testing Framework', blockers: [30], deps: [30] },
  32: { name: 'Localization Hazırlığı', blockers: [31], deps: [31] },
  33: { name: 'Pre-Launch Final', blockers: [32], deps: [32] }
};

// Validation fonksiyonları
function validateYAMLStructure(data) {
  const errors = [];

  // Zorunlu alanlar
  for (const field of REQUIRED_FIELDS) {
    if (!data[field]) {
      errors.push(`Eksik zorunlu alan: ${field}`);
    }
  }

  // currentTask validation
  if (data.currentTask) {
    for (const field of CURRENT_TASK_REQUIRED) {
      if (!data.currentTask[field]) {
        errors.push(`currentTask eksik: ${field}`);
      }
    }
  }

  return errors;
}

function validateStepSequence(data) {
  const errors = [];

  if (!data.currentTask) return errors;

  const currentStep = data.currentTask.step;
  const currentPart = data.currentTask.part;

  // Geçerli adım mı?
  if (!VALID_STEPS[currentStep]) {
    errors.push(`Geçersiz adım numarası: ${currentStep}`);
    return errors;
  }

  // Bloke kontrolü
  const stepInfo = VALID_STEPS[currentStep];
  if (stepInfo.blockers.length > 0 && currentStep > 1) {
    // Tamamlanmış adımları kontrol et
    const completedSteps = data.developmentPlan?.completedSteps || [];

    for (const blocker of stepInfo.blockers) {
      if (!completedSteps.includes(blocker) && blocker < currentStep) {
        errors.push(`Adım ${currentStep} bloke: Önce ${blocker} tamamlanmalı`);
      }
    }
  }

  // Part uyumu
  const expectedPart = Math.ceil(currentStep / 10) || 1;
  if (currentPart !== expectedPart) {
    errors.push(`Adım ${currentStep} Part ${currentPart} ile eşleşmiyor (beklenen: ${expectedPart})`);
  }

  return errors;
}

function validateDevelopmentPlan(data) {
  const errors = [];

  if (!data.developmentPlan) return errors;

  const completed = data.developmentPlan.completedSteps || [];

  // Sıralı tamamlama kontrolü
  for (let i = 1; i < completed.length; i++) {
    const current = completed[i];
    const previous = completed[i - 1];

    if (current < previous) {
      errors.push(`Adım sırası hatası: ${current} < ${previous}`);
    }
  }

  // Mevcut adımdan önce tamamlanmış olmalı
  if (data.currentTask) {
    const currentStep = data.currentTask.step;
    for (const step of completed) {
      if (step >= currentStep) {
        errors.push(`Tamamlanan adım ${step} >= mevcut adım ${currentStep}`);
      }
    }
  }

  return errors;
}

// Ana fonksiyon
function validate(strict = false) {
  log('\n', 'reset');
  logBox('KPSS Agent Kit - Task Validator v2.1', 'cyan');

  const TASK_FILE = path.join(__dirname, '..', '.agent', 'CURRENT_TASK.yaml');

  // Dosya var mı?
  if (!fs.existsSync(TASK_FILE)) {
    log('❌ CURRENT_TASK.yaml bulunamadı', 'red');
    log(`   Konum: ${TASK_FILE}`, 'yellow');
    log('\n💡 Dosyayı oluşturun veya .agent/ dizinini kontrol edin.', 'blue');
    process.exit(1);
  }

  // YAML oku
  let content;
  try {
    content = fs.readFileSync(TASK_FILE, 'utf8');
  } catch (error) {
    log(`❌ Dosya okunamadı: ${error.message}`, 'red');
    process.exit(1);
  }

  // YAML parse et
  let data;
  try {
    data = parseYAML(content);
  } catch (error) {
    log(`❌ YAML parse hatası: ${error.message}`, 'red');
    process.exit(1);
  }

  // Tüm validation'ları çalıştır
  const allErrors = [
    ...validateYAMLStructure(data),
    ...validateStepSequence(data),
    ...validateDevelopmentPlan(data)
  ];

  // Sonuç
  log('\n', 'reset');
  log('📋 Validation Sonuçları:', 'bold');

  if (allErrors.length === 0) {
    log('✅ Tüm kontroller geçti!', 'green');
    log(`\n   Mevcut: Part ${data.currentTask?.part}, Step ${data.currentTask?.step}`, 'blue');
    log(`   Durum: ${data.currentTask?.status}`, 'blue');
    log(`   İlerleme: ${data.developmentPlan?.completedSteps?.length || 0}/33`, 'blue');
    log('\n', 'reset');
    process.exit(0);
  }

  log(`\n❌ ${allErrors.length} hata bulundu:\n`, 'red');
  allErrors.forEach((error, i) => {
    log(`   ${i + 1}. ${error}`, 'yellow');
  });

  if (strict) {
    log('\n❌ Strict mode: Validation başarısız', 'red');
    process.exit(1);
  } else {
    log('\n⚠️ Non-strict mode: Devam ediliyor...', 'yellow');
    process.exit(0);
  }
}

// CLI args
const args = process.argv.slice(2);
const strictMode = args.includes('--strict');

validate(strictMode);