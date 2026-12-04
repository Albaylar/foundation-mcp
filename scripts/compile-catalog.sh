#!/usr/bin/env bash
# Really compiles the catalog's components against the generated token file, so a
# component or a token name that does not compile can never reach an app.
# Usage: scripts/compile-catalog.sh swiftui|flutter|web   (from the repository root)
set -euo pipefail
platform="${1:?usage: compile-catalog.sh swiftui|flutter|web}"
root="$(pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

go build -o "$work/foundation" ./cmd/foundation

case "$platform" in
  swiftui)
    typecheck() { # $1 = folder name, the rest = extra export flags
      local dir="$work/$1"
      shift
      mkdir -p "$dir"
      "$work/foundation" --catalog ./catalog "$@" --export swiftui > "$dir/FoundationTokens.swift"
      cp catalog/components/*/swiftui/*.swift "$dir/"
      (cd "$dir" && xcrun swiftc -typecheck -sdk "$(xcrun --sdk iphonesimulator --show-sdk-path)" \
        -target arm64-apple-ios17.0-simulator -swift-version 6 ./*.swift)
    }
    typecheck base
    # The base tokens never produce adaptive colors or fixed sizes; this fixture does.
    typecheck project --tokens internal/catalog/testdata/project-tokens.json
    ;;
  flutter)
    mkdir -p "$work/app/lib/tokens" "$work/app/lib/components"
    "$work/foundation" --catalog "$root/catalog" --export flutter > "$work/app/lib/tokens/foundation_tokens.dart"
    cp catalog/components/*/flutter/*.dart "$work/app/lib/components/"
    cd "$work/app"
    cat > pubspec.yaml <<'EOF'
name: catalog_check
publish_to: none
environment:
  sdk: ">=3.5.0 <4.0.0"
dependencies:
  flutter:
    sdk: flutter
EOF
    flutter pub get
    flutter analyze --no-pub --no-fatal-infos
    ;;
  web)
    # Web components are TSX files; typecheck them strictly with TypeScript.
    shopt -s nullglob
    files=(catalog/components/*/web/*.tsx)
    if [ "${#files[@]}" -eq 0 ]; then
      echo "no web components in the catalog yet; nothing to typecheck"
    else
      mkdir -p "$work/web/src"
      cp "${files[@]}" "$work/web/src/"
      cd "$work/web"
      echo '{ "name": "catalog-check", "private": true, "type": "module" }' > package.json
      echo '{ "compilerOptions": { "strict": true, "noEmit": true, "jsx": "react-jsx", "module": "esnext", "moduleResolution": "bundler", "target": "es2022", "lib": ["es2022", "dom", "dom.iterable"], "skipLibCheck": true }, "include": ["src"] }' > tsconfig.json
      npm install --silent --no-audit --no-fund --save-exact typescript@7.0.2 react@19.3.1 react-dom@19.3.1 @types/react @types/react-dom
      npx --no-install tsc -p tsconfig.json
    fi
    ;;
  *)
    echo "unknown platform: $platform" >&2
    exit 2
    ;;
esac
echo "catalog compiles: $platform"
