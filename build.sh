#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

# Set these environment variables on your own machine. Never commit your keystore.
: "${ANDROID_JAR:?Set ANDROID_JAR to the path of android.jar}"
: "${DX:?Set DX to the path of the dx executable}"
: "${KEYSTORE_PATH:?Set KEYSTORE_PATH to your private keystore file}"
: "${KEY_ALIAS:?Set KEY_ALIAS to your signing key alias}"
: "${KEYSTORE_PASS:?Set KEYSTORE_PASS in your shell environment}"
: "${KEY_PASS:?Set KEY_PASS in your shell environment}"

AAPT="${AAPT:-aapt}"
JAVAC="${JAVAC:-javac}"
ZIPALIGN="${ZIPALIGN:-zipalign}"
APKSIGNER="${APKSIGNER:-apksigner}"

rm -rf gen classes classes.dex app-unsigned.apk app-aligned.apk app-signed.apk javac.log
mkdir -p gen/com/glass/browser classes
"$AAPT" package -f -m -J gen -M AndroidManifest.xml -S res -A assets -I "$ANDROID_JAR" -F app-unsigned.apk
SRCS="gen/com/glass/browser/R.java $(find src -name '*.java')"
# shellcheck disable=SC2086
"$JAVAC" -source 1.8 -target 1.8 -encoding UTF-8 -classpath "$ANDROID_JAR" -d classes $SRCS 2> javac.log || { cat javac.log; exit 1; }
"$DX" --dex --output=classes.dex classes/
"$AAPT" add app-unsigned.apk classes.dex
"$ZIPALIGN" -f 4 app-unsigned.apk app-aligned.apk
"$APKSIGNER" sign --ks "$KEYSTORE_PATH" --ks-key-alias "$KEY_ALIAS" \
  --ks-pass env:KEYSTORE_PASS --key-pass env:KEY_PASS \
  --out app-signed.apk app-aligned.apk
"$APKSIGNER" verify app-signed.apk
printf 'Build complete: %s\n' "$PWD/app-signed.apk"
