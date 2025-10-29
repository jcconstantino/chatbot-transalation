# Amazon Bedrock Chatbot Deployment Guide for Visayan Dialects

## Overview
This guide deploys a multilingual chatbot using Amazon Bedrock that can understand and respond in Visayan dialects (Cebuano, Hiligaynon, Waray) and Filipino/English for livestock assistance.

## Architecture
- **Frontend**: React component integrated into existing app
- **Backend**: AWS Lambda function with Bedrock integration
- **API**: API Gateway for REST endpoints
- **AI Model**: Claude 3 Haiku for multilingual support

## Prerequisites
- AWS CLI configured with appropriate permissions
- Node.js and npm installed
- Existing React application

## Step 1: Lambda Function Setup

### 1.1 IAM Role Creation
```bash
aws iam create-role \
  --role-name BedrockChatbotLambdaRole \
  --assume-role-policy-document '{
    "Version": "2012-10-17",
    "Statement": [{
      "Effect": "Allow",
      "Principal": {"Service": "lambda.amazonaws.com"},
      "Action": "sts:AssumeRole"
    }]
  }'

aws iam attach-role-policy \
  --role-name BedrockChatbotLambdaRole \
  --policy-arn arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole

aws iam put-role-policy \
  --role-name BedrockChatbotLambdaRole \
  --policy-name BedrockInvokePolicy \
  --policy-document '{
    "Version": "2012-10-17",
    "Statement": [{
      "Effect": "Allow",
      "Action": [
        "bedrock:InvokeModel",
        "bedrock:InvokeModelWithResponseStream"
      ],
      "Resource": "*"
    }]
  }'
```

### 1.2 Lambda Function Deployment
```bash
cd lambda
npm install
zip -r bedrock-chatbot.zip .

aws lambda create-function \
  --function-name BedrockChatbotFunction \
  --runtime nodejs18.x \
  --role arn:aws:iam::YOUR_ACCOUNT:role/BedrockChatbotLambdaRole \
  --handler bedrock-chatbot.handler \
  --timeout 30 \
  --zip-file fileb://bedrock-chatbot.zip
```

## Step 2: API Gateway Setup

### 2.1 Create REST API
```bash
aws apigateway create-rest-api \
  --name BedrockChatbotAPI \
  --description "API for Visayan dialect chatbot"
```

### 2.2 Configure API Resources and Methods
```bash
# Get API ID from previous command
API_ID="your-api-id"
ROOT_RESOURCE_ID="your-root-resource-id"

# Create /chat resource
aws apigateway create-resource \
  --rest-api-id $API_ID \
  --parent-id $ROOT_RESOURCE_ID \
  --path-part chat

# Create POST method
RESOURCE_ID="your-chat-resource-id"
aws apigateway put-method \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method POST \
  --authorization-type NONE

# Configure Lambda integration
aws apigateway put-integration \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method POST \
  --type AWS_PROXY \
  --integration-http-method POST \
  --uri arn:aws:apigateway:us-east-1:lambda:path/2015-03-31/functions/arn:aws:lambda:us-east-1:YOUR_ACCOUNT:function:BedrockChatbotFunction/invocations

# Deploy API
aws apigateway create-deployment \
  --rest-api-id $API_ID \
  --stage-name prod
```

### 2.3 Grant API Gateway Permission to Lambda
```bash
aws lambda add-permission \
  --function-name BedrockChatbotFunction \
  --statement-id apigateway-invoke \
  --action lambda:InvokeFunction \
  --principal apigateway.amazonaws.com \
  --source-arn "arn:aws:execute-api:us-east-1:YOUR_ACCOUNT:$API_ID/*/*"
```

## Step 3: Frontend Integration

### 3.1 Update Chatbot Component
Replace the API endpoint in `src/components/Chatbot.js`:
```javascript
const response = await fetch('https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com/prod/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    message: inputMessage,
    language: selectedLanguage
  })
});
```

### 3.2 Build and Deploy React App
```bash
npm run build
```

Deploy to your existing Amplify app or hosting service.

## Step 4: Testing

### 4.1 Test Lambda Function
```bash
aws lambda invoke \
  --function-name BedrockChatbotFunction \
  --payload '{"body":"{\"message\":\"Unsa ang maayo nga pagkaon sa baka?\",\"language\":\"cebuano\"}"}' \
  response.json
```

### 4.2 Test API Gateway
```bash
curl -X POST https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com/prod/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Unsa ang maayo nga pagkaon sa baka?","language":"cebuano"}'
```

## Step 5: Monitoring and Optimization

### 5.1 CloudWatch Logs
Monitor Lambda function logs:
```bash
aws logs describe-log-groups --log-group-name-prefix /aws/lambda/BedrockChatbotFunction
```

### 5.2 Cost Optimization
- Use Claude 3 Haiku for cost-effective responses
- Implement response caching for common questions
- Set appropriate Lambda timeout and memory limits

## Supported Languages and Features

### Languages Supported:
- **Cebuano**: Primary Visayan dialect
- **Hiligaynon**: Western Visayas dialect  
- **Waray**: Eastern Visayas dialect
- **Filipino/Tagalog**: National language
- **English**: International language

### Livestock Topics Covered:
- Animal health diagnosis and treatment
- Feed recommendations and nutrition
- Breeding and reproduction advice
- Disease prevention and management
- Local farming practices in the Philippines
- Weather-related livestock care

## Sample Conversations

### Cebuano Example:
**User**: "Unsa ang maayo nga pagkaon sa baka?"
**Bot**: "Para sa mga baka, maayo ang mga sagbot sama sa napier grass, ipil-ipil, ug madre de cacao. Kinahanglan usab og tubig nga limpyo ug mineral supplements."

### Hiligaynon Example:
**User**: "Ano ang sintomas sang sakit sa manok?"
**Bot**: "Ang mga sintomas sang sakit sa manok nagalakip sang pagkaluya, wala gana magkaon, hilanat, ubo, ug pagbag-o sang kolor sang tai."

## Troubleshooting

### Common Issues:
1. **403 Forbidden**: Check IAM permissions for Bedrock access
2. **Timeout**: Increase Lambda timeout or optimize model calls
3. **CORS Issues**: Configure API Gateway CORS settings
4. **Model Access**: Ensure Bedrock models are enabled in your region

### Debug Commands:
```bash
# Check Lambda function status
aws lambda get-function --function-name BedrockChatbotFunction

# View recent logs
aws logs filter-log-events --log-group-name /aws/lambda/BedrockChatbotFunction --start-time $(date -d '1 hour ago' +%s)000
```

## Security Best Practices

1. **API Rate Limiting**: Implement throttling in API Gateway
2. **Input Validation**: Sanitize user inputs in Lambda
3. **CORS Configuration**: Restrict origins to your domain
4. **IAM Least Privilege**: Grant minimal required permissions
5. **Encryption**: Enable encryption at rest and in transit

## Cost Estimation

### Monthly Costs (estimated for 1000 conversations):
- **Lambda**: ~$0.20 (128MB, 5s average)
- **API Gateway**: ~$3.50 (1000 requests)
- **Bedrock Claude 3 Haiku**: ~$0.25 (input) + ~$1.25 (output)
- **Total**: ~$5.20/month

## Next Steps

1. **Fine-tuning**: Create custom models for specific livestock topics
2. **Voice Integration**: Add speech-to-text for voice queries
3. **Image Analysis**: Integrate with Bedrock's vision models for livestock health assessment
4. **Analytics**: Implement conversation analytics and insights
5. **Multilingual Expansion**: Add more Philippine regional languages

## Support

For issues or questions:
- Check AWS Bedrock documentation
- Review CloudWatch logs for errors
- Test individual components (Lambda, API Gateway, Bedrock)
- Verify IAM permissions and resource configurations

---

**Note**: Replace `YOUR_ACCOUNT`, `YOUR_API_ID`, and other placeholders with your actual AWS account details.
