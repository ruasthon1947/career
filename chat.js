// const API_KEY = 'AIzaSyDmy5S5Z3IYJbXANSg3gXZATOdvLiGIjUQ';
// const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
// const MODEL = 'gemini-2.0-flash';


// const chatMessages = document.getElementById('chatMessages');
// const messageInput = document.getElementById('messageInput');
// const sendButton = document.getElementById('sendButton');

// let conversationHistory = [];

// function addMessage(content, isUser = false) {
//     const messageDiv = document.createElement('div');
//     messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
//     const contentDiv = document.createElement('div');
//     contentDiv.className = 'message-content';
//     contentDiv.textContent = content;
    
//     messageDiv.appendChild(contentDiv);
//     chatMessages.appendChild(messageDiv);
    
//     chatMessages.scrollTop = chatMessages.scrollHeight;
// }

// function showTypingIndicator() {
//     const typingDiv = document.createElement('div');
//     typingDiv.className = 'message bot';
//     typingDiv.id = 'typingIndicator';
    
//     const indicator = document.createElement('div');
//     indicator.className = 'typing-indicator';
//     indicator.innerHTML = '<span></span><span></span><span></span>';
    
//     typingDiv.appendChild(indicator);
//     chatMessages.appendChild(typingDiv);
//     chatMessages.scrollTop = chatMessages.scrollHeight;
// }

// // Remove typing indicator
// function removeTypingIndicator() {
//     const indicator = document.getElementById('typingIndicator');
//     if (indicator) {
//         indicator.remove();
//     }
// }

// // Show error message
// function showError(message) {
//     const errorDiv = document.createElement('div');
//     errorDiv.className = 'error-message';
//     errorDiv.textContent = message;
//     chatMessages.appendChild(errorDiv);
    
//     setTimeout(() => errorDiv.remove(), 5000);
// }

// // Send message to API
// async function sendMessage() {
//     const message = messageInput.value.trim();
    
//     if (!message) return;
    
//     if (API_KEY === 'YOUR_ANTHROPIC_API_KEY_HERE') {
//         showError('Please add your Anthropic API key in the JavaScript code!');
//         return;
//     }

//     // Add user message to chat
//     addMessage(message, true);
//     messageInput.value = '';
    
//     // Add to conversation history
//     conversationHistory.push({
//         role: 'user',
//         content: message
//     });

//     // Disable input while processing
//     messageInput.disabled = true;
//     sendButton.disabled = true;
//     showTypingIndicator();

//     try {
//         const response = await fetch(API_URL, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'x-api-key': API_KEY,
//                 'anthropic-version': '2023-06-01'
//             },
//             body: JSON.stringify({
//                 model: MODEL,
//                 max_tokens: 1024,
//                 messages: conversationHistory
//             })
//         });

//         if (!response.ok) {
//             const error = await response.json();
//             throw new Error(error.error?.message || 'API request failed');
//         }

//         const data = await response.json();
//         const botMessage = data.content[0].text;

//         // Add assistant response to history
//         conversationHistory.push({
//             role: 'assistant',
//             content: botMessage
//         });

//         removeTypingIndicator();
//         addMessage(botMessage);

//     } catch (error) {
//         removeTypingIndicator();
//         showError(`Error: ${error.message}`);
//         console.error('Chat error:', error);
//     } finally {
//         messageInput.disabled = false;
//         sendButton.disabled = false;
//         messageInput.focus();
//     }
// }


// sendButton.addEventListener('click', sendMessage);

// messageInput.addEventListener('keypress', (e) => {
//     if (e.key === 'Enter') {
//         sendMessage();
//     }
// });


// messageInput.focus();


// const API_KEY = 'YOUR_HUGGINGFACE_API_KEY_HERE';
// const API_URL = 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium';

// const chatMessages = document.getElementById('chatMessages');
// const messageInput = document.getElementById('messageInput');
// const sendButton = document.getElementById('sendButton');

// let conversationHistory = [];

// function addMessage(content, isUser = false) {
//     const messageDiv = document.createElement('div');
//     messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
//     const contentDiv = document.createElement('div');
//     contentDiv.className = 'message-content';
//     contentDiv.textContent = content;
    
//     messageDiv.appendChild(contentDiv);
//     chatMessages.appendChild(messageDiv);
    
//     chatMessages.scrollTop = chatMessages.scrollHeight;
// }

// function showTypingIndicator() {
//     const typingDiv = document.createElement('div');
//     typingDiv.className = 'message bot';
//     typingDiv.id = 'typingIndicator';
    
//     const indicator = document.createElement('div');
//     indicator.className = 'typing-indicator';
//     indicator.innerHTML = '<span></span><span></span><span></span>';
    
//     typingDiv.appendChild(indicator);
//     chatMessages.appendChild(typingDiv);
//     chatMessages.scrollTop = chatMessages.scrollHeight;
// }

// function removeTypingIndicator() {
//     const indicator = document.getElementById('typingIndicator');
//     if (indicator) {
//         indicator.remove();
//     }
// }

// function showError(message) {
//     const errorDiv = document.createElement('div');
//     errorDiv.className = 'error-message';
//     errorDiv.textContent = message;
//     chatMessages.appendChild(errorDiv);
    
//     setTimeout(() => errorDiv.remove(), 5000);
// }

// async function sendMessage() {
//     const message = messageInput.value.trim();
    
//     if (!message) return;

//     if (API_KEY === 'YOUR_HUGGINGFACE_API_KEY_HERE') {
//         showError('Please add your Hugging Face API key! Get one free at https://huggingface.co/settings/tokens');
//         return;
//     }

//     // Add user message to chat
//     addMessage(message, true);
//     messageInput.value = '';
    
//     // Build conversation context
//     const conversationText = conversationHistory.join('\n') + '\nUser: ' + message + '\nBot:';

//     // Disable input while processing
//     messageInput.disabled = true;
//     sendButton.disabled = true;
//     showTypingIndicator();

//     try {
//         const response = await fetch(API_URL, {
//             method: 'POST',
//             headers: {
//                 'Authorization': `Bearer ${API_KEY}`,
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 inputs: conversationText,
//                 parameters: {
//                     max_length: 150,
//                     temperature: 0.7,
//                     top_p: 0.9
//                 }
//             })
//         });

//         if (!response.ok) {
//             const error = await response.json();
//             // Handle model loading error
//             if (error.error && error.error.includes('loading')) {
//                 throw new Error('Model is loading, please wait 20 seconds and try again');
//             }
//             throw new Error(error.error || `API request failed: ${response.status}`);
//         }

//         const data = await response.json();
        
//         // Check if response is valid
//         if (!data || !data[0] || !data[0].generated_text) {
//             throw new Error('Invalid response from API');
//         }
        
//         let botMessage = data[0].generated_text;
        
//         // Extract only the new response
//         botMessage = botMessage.split('Bot:').pop().split('User:')[0].trim();

//         // Update conversation history
//         conversationHistory.push(`User: ${message}`);
//         conversationHistory.push(`Bot: ${botMessage}`);
        
//         // Keep only last 10 exchanges to avoid context overflow
//         if (conversationHistory.length > 20) {
//             conversationHistory = conversationHistory.slice(-20);
//         }

//         removeTypingIndicator();
//         addMessage(botMessage);

//     } catch (error) {
//         removeTypingIndicator();
//         showError(`Error: ${error.message}`);
//         console.error('Chat error:', error);
//     } finally {
//         messageInput.disabled = false;
//         sendButton.disabled = false;
//         messageInput.focus();
//     }
// }

// sendButton.addEventListener('click', sendMessage);

// messageInput.addEventListener('keypress', (e) => {
//     if (e.key === 'Enter') {
//         sendMessage();
//     }
// });


// const API_KEY = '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';
// Using CORS proxy to bypass browser restrictions
const API_URL = 'https://api-inference.huggingface.co/models/meta-llama/Llama-3.2-1B-Instruct';

const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

let conversationHistory = [];

function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typingIndicator';
    
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.innerHTML = '<span></span><span></span><span></span>';
    
    typingDiv.appendChild(indicator);
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    chatMessages.appendChild(errorDiv);
    
    setTimeout(() => errorDiv.remove(), 8000);
}

async function sendMessage() {
    const message = messageInput.value.trim();
    
    if (!message) return;

    // Add user message to chat
    addMessage(message, true);
    messageInput.value = '';
    
    // Add to conversation history
    conversationHistory.push({
        role: 'user',
        content: message
    });

    // Disable input while processing
    messageInput.disabled = true;
    sendButton.disabled = true;
    showTypingIndicator();

    try {
        console.log('Sending request to:', API_URL);
        
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                inputs: message,
                parameters: {
                    max_new_tokens: 250,
                    temperature: 0.7,
                    top_p: 0.95,
                    return_full_text: false
                }
            })
        });

        console.log('Response status:', response.status);

        if (!response.ok) {
            let errorMessage;
            try {
                const error = await response.json();
                console.error('API Error:', error);
                
                // Check for specific error types
                if (error.error && typeof error.error === 'string') {
                    if (error.error.includes('loading')) {
                        errorMessage = 'Model is loading (first time can take 30-60 seconds). Please wait and try again.';
                    } else if (error.error.includes('rate limit')) {
                        errorMessage = 'Too many requests. Please wait a moment and try again.';
                    } else if (error.error.includes('authorization')) {
                        errorMessage = 'Invalid API key. Please check your Hugging Face token.';
                    } else {
                        errorMessage = error.error;
                    }
                } else {
                    errorMessage = `API Error: ${response.status}`;
                }
            } catch (e) {
                errorMessage = `HTTP Error: ${response.status}`;
            }
            throw new Error(errorMessage);
        }

        const data = await response.json();
        console.log('API Response:', data);
        
        // Handle different response formats
        let botMessage;
        if (Array.isArray(data) && data.length > 0) {
            if (data[0].generated_text) {
                botMessage = data[0].generated_text;
            } else if (data[0].generation) {
                botMessage = data[0].generation;
            } else {
                botMessage = JSON.stringify(data[0]);
            }
        } else if (data.generated_text) {
            botMessage = data.generated_text;
        } else {
            throw new Error('Unexpected response format from API');
        }

        // Clean up the response if needed
        botMessage = botMessage.trim();
        
        if (!botMessage) {
            throw new Error('Empty response from API');
        }

        // Add assistant response to history
        conversationHistory.push({
            role: 'assistant',
            content: botMessage
        });
        
        // Keep only last 10 exchanges
        if (conversationHistory.length > 20) {
            conversationHistory = conversationHistory.slice(-20);
        }

        removeTypingIndicator();
        addMessage(botMessage);

    } catch (error) {
        removeTypingIndicator();
        console.error('Full error details:', error);
        
        // Check for network errors
        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            showError('Network error. Check your internet connection or try disabling browser extensions.');
        } else {
            showError(`Error: ${error.message}`);
        }
    } finally {
        messageInput.disabled = false;
        sendButton.disabled = false;
        messageInput.focus();
    }
}

sendButton.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

messageInput.focus();