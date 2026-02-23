// DeepSeek API configuration
const config = {
  baseUrl: 'https://api.deepseek.com',
  apiKey: 'sk-6242f41a6f9647179bda45c2be2e2adb',
  model: 'deepseek-chat'
};

// Function to get AI response
async function getAIResponse(message) {
  try {
    const response = await fetch(`${config.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error getting AI response:', error);
    return `Error: ${error.message}`;
  }
}

// Example usage
async function main() {
  const userMessage = 'Hello, how are you?';
  console.log('User:', userMessage);
  
  const aiResponse = await getAIResponse(userMessage);
  console.log('AI:', aiResponse);
}

// Run the example
main();
