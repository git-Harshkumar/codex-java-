const fs = require('fs');
const path = require('path');

const buildGradlePath = path.join(__dirname, 'android', 'build.gradle');

console.log('Reading android/build.gradle...');
let content = fs.readFileSync(buildGradlePath, 'utf8');

// Upgrade AGP from 8.2.1 to 8.3.2
content = content.replace(
  "classpath(\"com.android.tools.build:gradle:8.2.1\")",
  "classpath(\"com.android.tools.build:gradle:8.3.2\")"
);

// Upgrade Kotlin from 1.9.22 to 1.9.24 (compatible with AGP 8.3.x)
content = content.replace(
  'kotlinVersion = "1.9.22"',
  'kotlinVersion = "1.9.24"'
);

fs.writeFileSync(buildGradlePath, content, 'utf8');
console.log('✅ android/build.gradle updated:');
console.log('   AGP: 8.2.1 → 8.3.2');
console.log('   Kotlin: 1.9.22 → 1.9.24');

// Also clear the gradle cache so it re-resolves
const gradleCachePath = path.join(__dirname, 'android', '.gradle');
if (fs.existsSync(gradleCachePath)) {
  fs.rmSync(gradleCachePath, { recursive: true, force: true });
  console.log('✅ Cleared android/.gradle cache');
}

console.log('\nNow run: npm run android');

