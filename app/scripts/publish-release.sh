#!/usr/bin/env bash
# Build the Windows installers and publish them, with the macOS and Linux builds from GitHub Actions,
# to the configured Hintily download host.
#   bash scripts/publish-release.sh [host]     # or set HINTILY_RELEASE_HOST
# Publishes versioned files plus stable names the website links to, and latest*.yml for
# electron-updater (the app's publish provider is "generic" on that URL).
# macOS and Linux come from the latest successful "Desktop builds" run for this version
# (run it first: gh workflow run desktop-builds.yml); without one, only Windows is published.
set -euo pipefail
HOST="${1:-${HINTILY_RELEASE_HOST:?Set HINTILY_RELEASE_HOST or pass a release host}}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

VERSION=$(node -p "require('./package.json').version")
BASE="${HINTILY_DOWNLOAD_URL:?Set HINTILY_DOWNLOAD_URL to the Hintily download base URL}"
BASE="${BASE%/}"
# Always package what is in the repo now, never an older dist/.
npm run build >/dev/null
npx electron-builder --win --publish never -c.publish.provider=generic -c.publish.url="$BASE" >/dev/null
SETUP="release/Hintily Setup ${VERSION}.exe"
PORTABLE="release/Hintily ${VERSION}.exe"
[ -f "$SETUP" ] && [ -f "$PORTABLE" ] || { echo "installers missing in release/"; ls release; exit 1; }

STAGE=$(mktemp -d)
cp "$SETUP" "$STAGE/Hintily-Setup-${VERSION}.exe"
cp "$PORTABLE" "$STAGE/Hintily-${VERSION}.exe"
cp "$SETUP" "$STAGE/Hintily-Setup.exe"
cp "$PORTABLE" "$STAGE/Hintily.exe"
cp "release/latest.yml" "$STAGE/latest.yml"
cp "${SETUP}.blockmap" "$STAGE/Hintily-Setup-${VERSION}.exe.blockmap" 2>/dev/null || true
# latest.yml references the versioned file name used by electron-builder; align it with what we uploaded.
sed -i "s|Hintily Setup ${VERSION}.exe|Hintily-Setup-${VERSION}.exe|g" "$STAGE/latest.yml"

# macOS and Linux, built on GitHub Actions. The box downloads them itself (much faster than this PC);
# the GitHub token goes over stdin, never onto a command line.
REPO=$(git config --get remote.origin.url | sed -E 's#.*github.com[:/](.+)\.git$#\1#; s#.*github.com[:/](.+)$#\1#')
RUN=$(gh run list -R "$REPO" --workflow desktop-builds.yml --status success --limit 1 --json databaseId --jq ".[0].databaseId" 2>/dev/null || true)
IDS=""
[ -n "$RUN" ] && IDS=$(gh api "repos/$REPO/actions/runs/$RUN/artifacts" --jq '.artifacts[] | "\(.name)=\(.id)"' | tr '\n' ' ')

tar czf - -C "$STAGE" . | ssh "$HOST" "mkdir -p /var/www/hintily/download && tar xzf - -C /var/www/hintily/download && chmod -R a+rX /var/www/hintily/download"
rm -rf "$STAGE"

if [ -n "$IDS" ]; then
  gh auth token | ssh "$HOST" "read T; set -e; D=/tmp/hintily-ci-$VERSION; rm -rf \$D; mkdir -p \$D; cd \$D
    for p in $IDS; do n=\${p%%=*}; i=\${p#*=}
      curl -fsSL -H \"Authorization: Bearer \$T\" -o \$n.zip https://api.github.com/repos/$REPO/actions/artifacts/\$i/zip
      mkdir -p \$n && (cd \$n && python3 -m zipfile -e ../\$n.zip .) && rm \$n.zip
    done
    grep -q 'version: $VERSION' */latest-mac.yml || { echo 'the macOS/Linux builds are not version $VERSION: run Desktop builds first'; exit 1; }
    W=/var/www/hintily/download
    cp */*$VERSION* */latest-mac.yml */latest-linux.yml \$W/
    cp \$W/Hintily-$VERSION-arm64.dmg \$W/Hintily-mac-arm64.dmg
    cp \$W/Hintily-$VERSION-x64.dmg \$W/Hintily-mac-x64.dmg
    cp \$W/Hintily-$VERSION-x86_64.AppImage \$W/Hintily-linux.AppImage
    cp \$W/Hintily-$VERSION-amd64.deb \$W/Hintily-linux.deb
    chmod -R a+rX \$W; rm -rf \$D"
else
  echo "no successful Desktop builds run: published Windows only"
fi
for f in Hintily-Setup.exe Hintily.exe latest.yml Hintily-mac-arm64.dmg Hintily-mac-x64.dmg latest-mac.yml Hintily-linux.AppImage Hintily-linux.deb latest-linux.yml; do
  printf "%-26s %s\n" "$f" "$(curl -sI "$BASE/$f" | grep -iE '^HTTP|^content-length' | tr -d '\r' | tr '\n' ' ')"
done
echo "published v${VERSION}"
