/**
 * Conversation Logger Service
 * Captures and logs conversations in structured JSON format
 * with user ID, message content, and timestamps
 */

export interface ConversationEntry {
  userId: string;
  userName: string;
  message: string;
  timestamp: string;
  messageType: 'text' | 'speech' | 'ai' | 'system';
  confidence?: number;
  emotion?: string;
}

export interface ConversationSession {
  sessionId: string;
  sessionTitle: string;
  startTime: string;
  participants: string[];
  entries: ConversationEntry[];
}

class ConversationLoggerService {
  private currentSession: ConversationSession | null = null;
  private isLogging: boolean = false;

  /**
   * Start a new conversation session
   */
  public startSession(sessionId: string, sessionTitle: string = 'ConnectAI Session'): void {
    this.currentSession = {
      sessionId,
      sessionTitle,
      startTime: new Date().toISOString(),
      participants: [],
      entries: []
    };
    this.isLogging = true;
    console.log('📝 Conversation logging started:', sessionId);
  }

  /**
   * Log a conversation entry
   */
  public logEntry(
    userId: string,
    userName: string,
    message: string,
    messageType: 'text' | 'speech' | 'ai' | 'system' = 'speech',
    confidence?: number,
    emotion?: string
  ): void {
    if (!this.currentSession || !this.isLogging) {
      console.warn('Cannot log entry: No active session');
      return;
    }

    // Add participant if not already included
    if (!this.currentSession.participants.includes(userId)) {
      this.currentSession.participants.push(userId);
    }

    const entry: ConversationEntry = {
      userId,
      userName,
      message: message.trim(),
      timestamp: new Date().toISOString(),
      messageType,
      confidence,
      emotion
    };

    this.currentSession.entries.push(entry);

    // Log to console in structured format
    console.log('💬 Conversation Entry:', {
      session: this.currentSession.sessionId,
      time: new Date().toLocaleTimeString(),
      user: userName,
      type: messageType,
      message: message.trim(),
      confidence: confidence ? `${Math.round(confidence * 100)}%` : undefined
    });

    // Auto-save to localStorage
    this.saveToLocalStorage();
  }

  /**
   * Get current session data
   */
  public getCurrentSession(): ConversationSession | null {
    return this.currentSession;
  }

  /**
   * Get conversation as JSON string
   */
  public getConversationJSON(): string {
    if (!this.currentSession) {
      return '{}';
    }
    return JSON.stringify(this.currentSession, null, 2);
  }

  /**
   * Export conversation data
   */
  public exportConversation(): ConversationSession | null {
    return this.currentSession ? { ...this.currentSession } : null;
  }

  /**
   * Save conversation to localStorage
   */
  private saveToLocalStorage(): void {
    if (!this.currentSession) return;

    try {
      const key = `conversation_${this.currentSession.sessionId}`;
      localStorage.setItem(key, JSON.stringify(this.currentSession));
    } catch (error) {
      console.error('Failed to save conversation to localStorage:', error);
    }
  }

  /**
   * Load conversation from localStorage
   */
  public loadSession(sessionId: string): ConversationSession | null {
    try {
      const key = `conversation_${sessionId}`;
      const data = localStorage.getItem(key);
      if (data) {
        const session = JSON.parse(data) as ConversationSession;
        this.currentSession = session;
        this.isLogging = true;
        console.log('📖 Loaded conversation session:', sessionId);
        return session;
      }
    } catch (error) {
      console.error('Failed to load conversation from localStorage:', error);
    }
    return null;
  }

  /**
   * Stop logging and finalize session
   */
  public stopSession(): ConversationSession | null {
    if (!this.currentSession) return null;

    const finalSession = { ...this.currentSession };
    this.isLogging = false;
    
    console.log('🏁 Conversation session ended:', {
      sessionId: finalSession.sessionId,
      duration: this.getSessionDuration(),
      totalEntries: finalSession.entries.length,
      participants: finalSession.participants.length
    });

    this.currentSession = null;
    return finalSession;
  }

  /**
   * Get session duration
   */
  private getSessionDuration(): string {
    if (!this.currentSession) return '0 minutes';

    const start = new Date(this.currentSession.startTime);
    const now = new Date();
    const diff = now.getTime() - start.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${minutes}m ${seconds}s`;
  }

  /**
   * Get conversation statistics
   */
  public getStatistics(): any {
    if (!this.currentSession) return null;

    const totalMessages = this.currentSession.entries.length;
    const byType = this.currentSession.entries.reduce((acc, entry) => {
      acc[entry.messageType] = (acc[entry.messageType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const byUser = this.currentSession.entries.reduce((acc, entry) => {
      acc[entry.userName] = (acc[entry.userName] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      sessionId: this.currentSession.sessionId,
      duration: this.getSessionDuration(),
      totalMessages,
      messagesByType: byType,
      messagesByUser: byUser,
      participants: this.currentSession.participants.length
    };
  }

  /**
   * Clear all stored conversations
   */
  public clearAllSessions(): void {
    const keys = Object.keys(localStorage).filter(key => key.startsWith('conversation_'));
    keys.forEach(key => localStorage.removeItem(key));
    console.log('🗑️ Cleared all conversation sessions');
  }
}

// Create and export singleton instance
export const conversationLogger = new ConversationLoggerService();