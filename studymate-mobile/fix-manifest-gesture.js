const fs = require('fs');
const path = require('path');

const BASE = path.join('C:', 'Dev', 'studymate-mobile');

console.log('Resolving build failures...');

// ── 1. Fix AndroidManifest.xml: remove missing mipmap icon references ─────────
const manifestPath = path.join(BASE, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath, 'utf8');

manifest = manifest
  .replace(/\s*android:icon="@mipmap\/ic_launcher"/g, '')
  .replace(/\s*android:roundIcon="@mipmap\/ic_launcher_round"/g, '');

fs.writeFileSync(manifestPath, manifest, 'utf8');
console.log('✅ AndroidManifest.xml: removed missing @mipmap/ic_launcher icons');

// ── 2. Update package.json: use react-native-gesture-handler 2.16.0 ──────────
// 2.16.0 is the official stable release for React Native 0.74 (before breaking changes in 2.16.1+)
const pkgPath = path.join(BASE, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.dependencies['react-native-gesture-handler'] = '2.16.0';
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2), 'utf8');
console.log('✅ package.json: react-native-gesture-handler set to 2.16.0');

// ── 3. Clear Gradle cache ─────────────────────────────────────────────────────
const gradleCache = path.join(BASE, 'android', '.gradle');
if (fs.existsSync(gradleCache)) {
  fs.rmSync(gradleCache, { recursive: true, force: true });
  console.log('✅ Cleared android/.gradle cache');
}

console.log('\nReady! Run:');
console.log('1. npm install');
console.log('2. npm run android');

