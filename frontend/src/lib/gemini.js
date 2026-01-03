/**
 * Gemini AI Integration Service
 * Provides AI-powered features for travel planning
 */

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

/**
 * Generate travel recommendations using Gemini AI
 */
export const generateTravelRecommendations = async (prompt, context = {}) => {
  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: buildPrompt(prompt, context)
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    return extractTextFromResponse(data);
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw error;
  }
};

/**
 * Analyze travel image using Gemini Vision
 */
export const analyzeTravelImage = async (imageBase64, prompt = 'Describe this travel destination and suggest activities') => {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            {
              text: prompt
            },
            {
              inline_data: {
                mime_type: 'image/jpeg',
                data: imageBase64
              }
            }
          ]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    return extractTextFromResponse(data);
  } catch (error) {
    console.error('Error analyzing image with Gemini:', error);
    throw error;
  }
};

/**
 * Chat with AI travel assistant
 */
export const chatWithTravelAssistant = async (message, conversationHistory = []) => {
  try {
    // Build conversation history for Gemini
    const contents = [];
    
    // Skip the initial welcome message from assistant (first item)
    const historyToSend = conversationHistory.slice(1);
    
    // Add system instructions as first message if conversation is starting
    if (historyToSend.length === 0) {
      contents.push({
        role: 'user',
        parts: [{
          text: `You are GlobeTrotter's travel assistant. CRITICAL: Keep ALL responses VERY SHORT (2-3 sentences max). Be direct, actionable, and travel-focused. No long paragraphs.`
        }]
      });
      contents.push({
        role: 'model',
        parts: [{
          text: 'Understood. I\'ll keep responses brief and helpful.'
        }]
      });
    }
    
    // Convert conversation history to Gemini format (alternating user/model)
    historyToSend.forEach(msg => {
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      });
    });

    // Add current user message with brevity reminder
    contents.push({
      role: 'user',
      parts: [{
        text: `[Brief: 2-3 sentences max] ${message}`
      }]
    });

    const requestBody = {
      contents: contents
    };

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorData;
      try {
        errorData = JSON.parse(errorText);
      } catch (e) {
        errorData = { error: { message: errorText || response.statusText } };
      }
      console.error('Gemini API error response:', errorData);
      const errorMessage = errorData.error?.message || response.statusText;
      throw new Error(errorMessage || `API error: ${response.status}`);
    }

    const data = await response.json();
    return extractTextFromResponse(data);
  } catch (error) {
    console.error('Error chatting with travel assistant:', error);
    throw error;
  }
};

/**
 * Build a contextual prompt for travel recommendations
 */
const buildPrompt = (userPrompt, context) => {
  let prompt = `You are a travel planning assistant for GlobeTrotter. ${userPrompt}\n\n`;

  if (context.destination) {
    prompt += `Context: User is planning a trip to ${context.destination}.\n`;
  }
  if (context.budget) {
    prompt += `Budget: ${context.budget} ${context.currency || 'USD'}.\n`;
  }
  if (context.duration) {
    prompt += `Trip duration: ${context.duration} days.\n`;
  }
  if (context.interests && context.interests.length > 0) {
    prompt += `Interests: ${context.interests.join(', ')}.\n`;
  }

  prompt += '\nProvide helpful, practical travel advice and suggestions.';
  return prompt;
};

/**
 * Extract text from Gemini API response
 */
const extractTextFromResponse = (data) => {
  try {
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      return data.candidates[0].content.parts[0].text;
    }
    throw new Error('Unexpected response format from Gemini API');
  } catch (error) {
    console.error('Error extracting text from Gemini response:', error);
    throw error;
  }
};
