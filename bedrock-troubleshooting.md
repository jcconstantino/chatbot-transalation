# Emergency Bedrock Troubleshooting Guide - PCC Presentation

## Issue: Bedrock Console Changes Affecting Chatbot

### Immediate Actions for Presentation:

#### 1. Check Model Access
```bash
# Verify you have access to models
aws bedrock list-foundation-models --region us-east-1
```

#### 2. Test Different Model Formats
Try these working model IDs:
- `amazon.nova-lite-v1:0` (newest, fastest)
- `anthropic.claude-3-haiku-20240307-v1:0` (reliable)
- `amazon.titan-text-express-v1` (fallback)

#### 3. Request Format for Nova Models
```json
{
  "messages": [
    {
      "role": "user", 
      "content": [{"text": "Your question here"}]
    }
  ],
  "inferenceConfig": {
    "maxTokens": 1000,
    "temperature": 0.7
  }
}
```

#### 4. Request Format for Claude Models
```json
{
  "messages": [
    {
      "role": "user",
      "content": "Your question here"
    }
  ],
  "max_tokens": 1000,
  "temperature": 0.7
}
```

#### 5. Request Format for Titan Models
```json
{
  "inputText": "Your question here",
  "textGenerationConfig": {
    "maxTokenCount": 1000,
    "temperature": 0.7
  }
}
```

### Quick Fix for Your Chatbot Code:

#### Update Model ID
Change your model ID to: `amazon.nova-lite-v1:0`

#### Update Request Format
```javascript
const params = {
  modelId: 'amazon.nova-lite-v1:0',
  body: JSON.stringify({
    messages: [{
      role: 'user',
      content: [{ text: userMessage }]
    }],
    inferenceConfig: {
      maxTokens: 1000,
      temperature: 0.7
    }
  })
};
```

### Alternative: Use Amazon Q Business
If Bedrock continues to have issues, consider switching to Amazon Q Business API:
- More stable for chatbot applications
- Better integration with business data
- Consistent API format

### Emergency Demo Strategy:
1. **Pre-record responses** for key demo questions
2. **Use mock data** if API calls fail
3. **Focus on UI/UX** rather than live AI responses
4. **Have backup slides** explaining the technical architecture

### Console Changes Impact:
- New Bedrock console may have different model configurations
- API endpoints remain the same
- Request/response formats may have been updated
- Check AWS documentation for latest changes

### Contact Support:
If issues persist, open AWS Support case with:
- Account ID
- Region: us-east-1
- Error messages
- Request/response examples
