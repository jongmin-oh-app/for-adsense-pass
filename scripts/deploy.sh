#!/bin/bash
set -e

BUCKET="nurse-burnout-check.site"
DISTRIBUTION_ID="E15UF1E97ELIZH"
WEB_DIR="$(cd "$(dirname "$0")/../apps/web" && pwd)"

echo "=== 1. 콘텐츠 생성 + 빌드 ==="
cd "$WEB_DIR"
pnpm run build

echo ""
echo "=== 2. S3 업로드 ==="
aws s3 sync "$WEB_DIR/dist/" "s3://$BUCKET/" --delete

echo ""
echo "=== 3. CloudFront 캐시 무효화 ==="
aws cloudfront create-invalidation \
  --distribution-id "$DISTRIBUTION_ID" \
  --paths "/*" \
  --query "Invalidation.Id" \
  --output text

echo ""
echo "=== 배포 완료 ==="
echo "https://xn--lk3bu3n36a.com"

