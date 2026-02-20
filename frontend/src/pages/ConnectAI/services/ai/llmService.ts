/**
 * Simple LLM integration service for AI responses
 * This is a basic implementation that can be extended with real LLM APIs
 * 
 * MOVED TO CONNECTAI: This service is now part of ConnectAI module structure
 * Location: client/pages/ConnectAI/services/ai/llmService.ts
 */

import { ChatMessage } from '../../types/chatTypes';

export interface LLMResponse {
  response: string;
  confidence: number;
  processingTime: number;
}

export class LLMService {
  private apiUrl: string | null = null;
  private apiKey: string | null = null;
  private isProcessing: boolean = false;

  constructor() {
    // Initialize with environment variables or default to mock responses
    this.apiUrl = import.meta.env.VITE_LLM_API_URL || null;
    this.apiKey = import.meta.env.VITE_LLM_API_KEY || null;
  }

  /**
   * Process chat context and generate AI response
   */
  public async generateResponse(
    messages: ChatMessage[], 
    currentUserId: string = 'user1'
  ): Promise<LLMResponse> {
    if (this.isProcessing) {
      throw new Error('LLM is already processing a request');
    }

    this.isProcessing = true;
    const startTime = Date.now();

    try {
      // If we have a real API configured, use it
      if (this.apiUrl && this.apiKey) {
        return await this.callRealLLM(messages, currentUserId);
      } else {
        // Otherwise, use mock responses for development
        return await this.generateMockResponse(messages, currentUserId);
      }
    } finally {
      this.isProcessing = false;
    }
  }

  /**
   * Check if LLM service is currently processing
   */
  public getProcessingStatus(): boolean {
    return this.isProcessing;
  }

  /**
   * Call real LLM API (OpenAI, Claude, etc.)
   */
  private async callRealLLM(messages: ChatMessage[], currentUserId: string): Promise<LLMResponse> {
    const startTime = Date.now();

    try {
      // Convert chat messages to LLM format
      const conversationContext = this.formatMessagesForLLM(messages);
      
      // Example OpenAI API call structure
      const response = await fetch(this.apiUrl!, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: conversationContext,
          max_tokens: 150,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error(`LLM API error: ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data.choices?.[0]?.message?.content || 'I apologize, but I couldn\'t generate a response.';

      return {
        response: aiResponse.trim(),
        confidence: 0.9,
        processingTime: Date.now() - startTime
      };
    } catch (error) {
      console.error('Real LLM API error:', error);
      // Fallback to mock response on error
      return this.generateMockResponse(messages, currentUserId);
    }
  }

  /**
   * Generate mock AI responses for development/testing
   */
  private async generateMockResponse(messages: ChatMessage[], currentUserId: string): Promise<LLMResponse> {
    const startTime = Date.now();
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

    const lastMessage = messages[messages.length - 1];
    const lastUserMessage = messages.filter(m => m.type !== 'ai' && m.type !== 'system').pop();
    
    let response = '';

    if (!lastUserMessage) {
      response = "Hello! I'm your AI assistant. How can I help you today?";
    } else {
      const userText = lastUserMessage.content.toLowerCase();
      
      // Simple keyword-based responses
      if (userText.includes('hello') || userText.includes('hi')) {
        response = `Hello ${lastUserMessage.userName}! Great to meet you. What would you like to discuss?`;
      } else if (userText.includes('how are you')) {
        response = "I'm doing well, thank you for asking! I'm here to help with any questions or discussions you might have.";
      } else if (userText.includes('weather')) {
        response = "I don't have access to real-time weather data, but I'd be happy to help you with other topics!";
      } else if (userText.includes('meeting') || userText.includes('discuss')) {
        response = "Sounds like you'd like to discuss something important. I'm all ears! What's on your mind?";
      } else if (userText.includes('help')) {
        response = "Of course! I'm here to help. What specific assistance do you need?";
      } else if (userText.includes('thank')) {
        response = "You're very welcome! I'm glad I could help. Is there anything else you'd like to discuss?";
      } else if (userText.includes('bye') || userText.includes('goodbye')) {
        response = "Goodbye! It was great talking with you. Feel free to reach out anytime!";
      } else {
        // Generate contextual responses based on message content
        const responses = [
          `That's an interesting point about "${lastUserMessage.content}". Can you tell me more?`,
          `I understand what you're saying about "${lastUserMessage.content}". Let me think about that...`,
          `Thanks for sharing that. Based on what you said about "${lastUserMessage.content}", I think we could explore this further.`,
          `That's a great observation! When you mention "${lastUserMessage.content}", it reminds me of similar discussions.`,
          `I appreciate you bringing up "${lastUserMessage.content}". What are your thoughts on how we might approach this?`
        ];
        response = responses[Math.floor(Math.random() * responses.length)];
      }
    }

    return {
      response: response,
      confidence: 0.75 + Math.random() * 0.2, // Random confidence between 0.75-0.95
      processingTime: Date.now() - startTime
    };
  }

  /**
   * Format chat messages for LLM API consumption
   */
  private formatMessagesForLLM(messages: ChatMessage[]) {
    const systemMessage = {
      role: 'system',
      content: 'You are a helpful AI assistant participating in a video conference. Be concise, friendly, and engaging. Respond naturally to user messages and questions.'
    };

    const conversationMessages = messages
      .filter(m => m.type !== 'system') // Filter out system messages
      .slice(-10) // Keep only last 10 messages for context
      .map(msg => ({
        role: msg.type === 'ai' ? 'assistant' : 'user',
        content: `${msg.userName}: ${msg.content}`
      }));

    return [systemMessage, ...conversationMessages];
  }

  /**
   * Get conversation summary for context
   */
  public getConversationSummary(messages: ChatMessage[]): string {
    const userMessages = messages.filter(m => m.type !== 'system' && m.type !== 'ai');
    const aiMessages = messages.filter(m => m.type === 'ai');
    
    return `Conversation summary: ${userMessages.length} user messages, ${aiMessages.length} AI responses. Latest topic: ${userMessages[userMessages.length - 1]?.content || 'No messages yet'}.`;
  }

  /**
   * Check if message requires AI response
   */
  public shouldRespond(messages: ChatMessage[], currentUserId: string): boolean {
    const lastMessage = messages[messages.length - 1];
    
    // Don't respond to AI's own messages or system messages
    if (!lastMessage || lastMessage.type === 'ai' || lastMessage.type === 'system') {
      return false;
    }

    // Simple heuristics for when to respond
    const content = lastMessage.content.toLowerCase();
    
    // Respond to direct questions
    if (content.includes('?')) return true;
    
    // Respond to AI mentions
    if (content.includes('ai') || content.includes('assistant')) return true;
    
    // Respond after 2-3 user messages without AI response
    const recentMessages = messages.slice(-3);
    const hasRecentAIResponse = recentMessages.some(m => m.type === 'ai');
    
    return !hasRecentAIResponse;
  }
}

// Create and export singleton instance
export const llmService = new LLMService();