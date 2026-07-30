#!/usr/bin/env bash
#
# Posts every question in questions.json to the QuestionService via the API Gateway.
# Requires: curl, jq
#
# Usage: ./post_questions.sh [path-to-questions.json] [base-url]

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
JSON_FILE="${1:-$SCRIPT_DIR/questions.json}"
BASE_URL="${2:-http://localhost:8765}"
ENDPOINT="$BASE_URL/questionservice/question/add"

if ! command -v jq >/dev/null 2>&1; then
    echo "Error: jq is required but not installed." >&2
    exit 1
fi

if [ ! -f "$JSON_FILE" ]; then
    echo "Error: questions file not found: $JSON_FILE" >&2
    exit 1
fi

total=$(jq 'length' "$JSON_FILE")
success=0
failed=0
failed_titles=()

echo "Posting $total questions to $ENDPOINT ..."
echo "---------------------------------------------"

for i in $(seq 0 $((total - 1))); do
    row=$(jq -c ".[$i]" "$JSON_FILE")
    title=$(jq -r ".[$i].questionTitle" "$JSON_FILE")

    http_code=$(curl -s -o /tmp/rtk_post_response.json -w "%{http_code}" \
        -X POST "$ENDPOINT" \
        -H "Content-Type: application/json" \
        -d "$row" || echo "000")

    if [[ "$http_code" =~ ^2 ]]; then
        success=$((success + 1))
        printf "[%3d/%d] OK  (%s) - %s\n" "$((i + 1))" "$total" "$http_code" "$title"
    else
        failed=$((failed + 1))
        failed_titles+=("$title (HTTP $http_code)")
        printf "[%3d/%d] FAIL (%s) - %s\n" "$((i + 1))" "$total" "$http_code" "$title"
        if [ -f /tmp/rtk_post_response.json ]; then
            echo "        Response: $(cat /tmp/rtk_post_response.json)"
        fi
    fi
done

rm -f /tmp/rtk_post_response.json

echo "---------------------------------------------"
echo "Done. Success: $success, Failed: $failed, Total: $total"

if [ "$failed" -gt 0 ]; then
    echo ""
    echo "Failed questions:"
    for t in "${failed_titles[@]}"; do
        echo "  - $t"
    done
    exit 1
fi
