#!/bin/bash

echo "🚀 EMERGENCY LAMBDA FIX FOR PRESENTATION"
echo "========================================"

cd lambda

# Create new deployment package
echo "📦 Creating deployment package..."
zip -r bedrock-chatbot-fixed.zip . -x "*.zip"

# Get your Lambda function name (adjust if different)
FUNCTION_NAME="pcc-livestock-assistant-bedrock-chatbot"

echo "🔄 Updating Lambda function..."
aws lambda update-function-code \
    --function-name $FUNCTION_NAME \
    --zip-file fileb://bedrock-chatbot-fixed.zip \
    --region us-east-1

if [ $? -eq 0 ]; then
    echo "✅ Lambda function updated successfully!"
    echo "🎯 Fixed issues:"
    echo "   - Changed model to amazon.nova-lite-v1:0"
    echo "   - Fixed request format"
    echo "   - Removed deprecated parameters"
    echo ""
    echo "🧪 Test your chatbot now!"
else
    echo "❌ Failed to update Lambda function"
    echo "💡 Try updating manually in AWS Console:"
    echo "   1. Go to Lambda console"
    echo "   2. Find function: $FUNCTION_NAME"
    echo "   3. Upload bedrock-chatbot-fixed.zip"
fi

echo ""
echo "🔧 Alternative: Manual AWS Console Update"
echo "1. AWS Console → Lambda → $FUNCTION_NAME"
echo "2. Upload bedrock-chatbot-fixed.zip"
echo "3. Test with sample message"
