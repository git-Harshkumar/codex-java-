const fs = require('fs');
const path = require('path');

const BASE = path.join('C:', 'Dev', 'studymate-mobile');

// ── 1. android/build.gradle — upgrade AGP to 8.6.1 and Kotlin to 1.9.24 ──────
const rootBuildGradle = path.join(BASE, 'android', 'build.gradle');
let rootContent = fs.readFileSync(rootBuildGradle, 'utf8');

rootContent = rootContent
  .replace(/com\.android\.tools\.build:gradle:[0-9.]+/g, 'com.android.tools.build:gradle:8.6.1')
  .replace(/kotlinVersion\s*=\s*"[0-9.]+"/,                 'kotlinVersion = "1.9.24"')
  .replace(/compileSdkVersion\s*=\s*\d+/,                   'compileSdkVersion = 35')
  .replace(/targetSdkVersion\s*=\s*\d+/,                    'targetSdkVersion = 35')
  .replace(/buildToolsVersion\s*=\s*"[0-9.]+"/,             'buildToolsVersion = "35.0.0"');

fs.writeFileSync(rootBuildGradle, rootContent, 'utf8');
console.log('✅ android/build.gradle → AGP 8.6.1, compileSdk/targetSdk 35, buildTools 35.0.0');

// ── 2. android/gradle/wrapper/gradle-wrapper.properties — Gradle 8.7 ─────────
const wrapperProps = path.join(BASE, 'android', 'gradle', 'wrapper', 'gradle-wrapper.properties');
let wrapperContent = fs.readFileSync(wrapperProps, 'utf8');

wrapperContent = wrapperContent.replace(
  /distributionUrl=.*/,
  'distributionUrl=https\\://services.gradle.org/distributions/gradle-8.7-bin.zip'
);

fs.writeFileSync(wrapperProps, wrapperContent, 'utf8');
console.log('✅ gradle-wrapper.properties → Gradle 8.7');

// ── 3. android/app/build.gradle — compileSdk, targetSdk, buildToolsVersion ───
const appBuildGradle = path.join(BASE, 'android', 'app', 'build.gradle');
if (fs.existsSync(appBuildGradle)) {
  let appContent = fs.readFileSync(appBuildGradle, 'utf8');

  appContent = appContent
    .replace(/buildToolsVersion\s+["'][0-9.]+["']/g, 'buildToolsVersion "35.0.0"')
    .replace(/compileSdkVersion\s+\d+/g,              'compileSdkVersion 35')
    .replace(/compileSdk\s+rootProject\.ext\.compileSdkVersion/g, 'compileSdk rootProject.ext.compileSdkVersion')
    .replace(/targetSdkVersion\s+rootProject\.ext\.targetSdkVersion/g, 'targetSdkVersion rootProject.ext.targetSdkVersion');

  fs.writeFileSync(appBuildGradle, appContent, 'utf8');
  console.log('✅ android/app/build.gradle updated');
}

// ── 4. Clear Gradle cache ──────────────────────────────────────────────────────
const gradleCache = path.join(BASE, 'android', '.gradle');
if (fs.existsSync(gradleCache)) {
  fs.rmSync(gradleCache, { recursive: true, force: true });
  console.log('✅ Cleared android/.gradle cache');
}

// ── 5. Kill all Gradle daemons ─────────────────────────────────────────────────
const { execSync } = require('child_process');
try {
  execSync('cd C:\\Dev\\studymate-mobile\\android && gradlew.bat --stop', { stdio: 'pipe' });
  console.log('✅ Gradle daemons stopped');
} catch (_) {
  console.log('ℹ️  Could not stop Gradle daemons (may not be running)');
}

console.log('\n🎉 All fixes applied. Now run: npm run android');

