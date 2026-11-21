const fs = require('fs');
const path = require('path');

const BASE = path.join('C:', 'Dev', 'studymate-mobile');

console.log('Resolving build issues...');

// ── 1. Fix styles.xml: Remove invalid rn_edit_text_material reference ───────
const stylesXmlPath = path.join(BASE, 'android', 'app', 'src', 'main', 'res', 'values', 'styles.xml');
const cleanStylesXml = `<resources>
    <style name="AppTheme" parent="Theme.AppCompat.DayNight.NoActionBar">
        <!-- Customize your theme here -->
    </style>
</resources>
`;
fs.writeFileSync(stylesXmlPath, cleanStylesXml, 'utf8');
console.log('✅ styles.xml updated (removed missing rn_edit_text_material)');

// ── 2. Update package.json: Use react-native-svg compatible with RN 0.74 ─────
const pkgJsonPath = path.join(BASE, 'package.json');
let pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));

// react-native-svg 15.2.0 is specifically stable and tested with RN 0.74 (pre-0.75 React Native API change)
pkg.dependencies['react-native-svg'] = '15.2.0';
fs.writeFileSync(pkgJsonPath, JSON.stringify(pkg, null, 2), 'utf8');
console.log('✅ package.json: react-native-svg set to 15.2.0');

// ── 3. Clear Gradle cache ──────────────────────────────────────────────────
const gradleCache = path.join(BASE, 'android', '.gradle');
if (fs.existsSync(gradleCache)) {
  fs.rmSync(gradleCache, { recursive: true, force: true });
  console.log('✅ Cleared android/.gradle cache');
}

console.log('\nReady! Now run:');
console.log('1. npm install');
console.log('2. npm run android');

