const fs = require('fs');
const path = require('path');
const https = require('https');

const destDir = path.join(__dirname, 'android', 'gradle', 'wrapper');
const destFile = path.join(destDir, 'gradle-wrapper.jar');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// GitHub raw release mirror
const sources = [
  'https://raw.githubusercontent.com/gradle/gradle/v8.6.0/gradle/wrapper/gradle-wrapper.jar',
  'https://raw.githubusercontent.com/facebook/react-native/v0.74.5/packages/react-native/template/android/gradle/wrapper/gradle-wrapper.jar',
  'https://raw.githubusercontent.com/react-native-community/cli/master/packages/template/android/gradle/wrapper/gradle-wrapper.jar'
];

let sourceIndex = 0;

function tryDownload(url) {
  console.log(`Downloading from: ${url}`);
  const req = https.get(url, { headers: { 'User-Agent': 'NodeJS' } }, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      console.log(`Following redirect to: ${res.headers.location}`);
      tryDownload(res.headers.location);
      return;
    }

    if (res.statusCode !== 200) {
      console.warn(`Source returned HTTP ${res.statusCode}. Trying next source...`);
      sourceIndex++;
      if (sourceIndex < sources.length) {
        tryDownload(sources[sourceIndex]);
      } else {
        console.error('All download sources failed.');
      }
      return;
    }

    const file = fs.createWriteStream(destFile);
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      const stats = fs.statSync(destFile);
      console.log(`\n🎉 Success! gradle-wrapper.jar created (${stats.size} bytes) at:`);
      console.log(destFile);
    });
  });

  req.on('error', (err) => {
    console.warn(`Request error: ${err.message}. Trying next source...`);
    sourceIndex++;
    if (sourceIndex < sources.length) {
      tryDownload(sources[sourceIndex]);
    } else {
      console.error('All download sources failed.');
    }
  });
}

tryDownload(sources[0]);
