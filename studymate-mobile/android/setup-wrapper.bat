@echo off
setlocal
cd /d "%~dp0"

echo [1/3] Downloading gradle-wrapper.jar...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; (New-Object Net.WebClient).DownloadFile('https://raw.githubusercontent.com/gradle/gradle/master/gradle/wrapper/gradle-wrapper.jar', 'gradle\wrapper\gradle-wrapper.jar')"

if exist "gradle\wrapper\gradle-wrapper.jar" (
    echo [2/3] gradle-wrapper.jar downloaded successfully.
) else (
    echo [ERROR] Failed to download gradle-wrapper.jar. Trying Maven Central fallback...
    powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; (New-Object Net.WebClient).DownloadFile('https://repo1.maven.org/maven2/org/gradle/gradle-wrapper/8.6/gradle-wrapper-8.6.jar', 'gradle\wrapper\gradle-wrapper.jar')"
)

echo [3/3] Testing Gradle Wrapper...
call gradlew.bat --version

echo Done!

