#!/usr/bin/env node
/**
 * Git hooks install script
 * KPSS Agent Kit - Pre-commit hook kurulumu
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const HOOKS_DIR = path.join(ROOT_DIR, '.git', 'hooks');
const PRE_COMMIT_SOURCE = path.join(ROOT_DIR, '.git', 'hooks', 'pre-commit');
const PRE_COMMIT_TARGET = path.join(ROOT_DIR, '.git', 'hooks', 'pre-commit');
const GIT_DIR = path.join(ROOT_DIR, '.git');

// Renkli çıktı
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function installHooks() {
  log('🪝 Git hooks kuruluyor...', 'blue');

  // .git dizini var mı kontrol et
  if (!fs.existsSync(GIT_DIR)) {
    log('❌ .git dizini bulunamadı. Önce `git init` çalıştırın.', 'red');
    process.exit(1);
  }

  // hooks dizini var mı kontrol et
  if (!fs.existsSync(HOOKS_DIR)) {
    fs.mkdirSync(HOOKS_DIR, { recursive: true });
    log('📁 hooks dizini oluşturuldu', 'green');
  }

  // pre-commit hook'u executable yap
  if (fs.existsSync(PRE_COMMIT_SOURCE)) {
    try {
      fs.chmodSync(PRE_COMMIT_SOURCE, '755');
      log('✅ pre-commit hook executable yapıldı', 'green');
    } catch (error) {
      log(`⚠️ chmod hatası: ${error.message}`, 'yellow');
    }
  }

  log('\n✅ Git hooks kurulumu tamamlandı!', 'green');
  log('\nKullanım:', 'blue');
  log('  npm run hooks:install  - Hooks\'u yeniden kur', 'reset');
  log('\nNot: Commit yaparken otomatik olarak çalışacaktır.', 'yellow');
}

installHooks();