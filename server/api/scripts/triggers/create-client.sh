#!/bin/bash

# Configuration
API_URL="http://localhost:3000/api/scripts/create-client"
CLIENT_ID="answerline"


DATA=$(cat <<EOF
{
  "id": "$CLIENT_ID",
  "onService": true,
  "domains": ["https://answerline.in/","https://answerline-ai.web.app"],
  "prompt": "You are a helpful assistant for Client Alpha.",
  "ui": {
    "appName": "Answerline AI",
    "avatars": [],
    "titleText": "Hello!",
    "titleTextEmo": "👋",
    "description":"",
    "displayQuestions": [
      { "label": "Pricing", "message": "Tell me about your pricing." },
      { "label": "Support", "message": "I need technical support." }
    ],
    "icon": ""
  },
  "theme": {
    "primary": "#3B82F6",
    "surface": "#FFFFFF",
    "background": "#F3F4F6",
    "text": "#111827",
    "text_dark": "#000000",
    "font": "Inter, sans-serif"
  },
  "limits": {
    "maxSessionTokens": 10000,
    "maxClientTokens": 1000000
  },
  "tools": {
  }
}
EOF
)

echo "🚀 Sending request to create client: $CLIENT_ID..."

# Send the request
curl -X POST "$API_URL" \
     -H "Content-Type: application/json" \
     -d "$DATA"

echo ""
echo "✅ Done."