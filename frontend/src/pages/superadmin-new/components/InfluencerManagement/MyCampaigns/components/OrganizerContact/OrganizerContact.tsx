import React, { useState } from 'react';
import { Button } from '../../../../../../ui/button';
import { Input } from '../../../../../../ui/input';
import { Textarea } from '../../../../../../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card';
import { Badge } from '../../../../../../ui/badge';
import { 
  MessageCircle, 
  Mail, 
  Phone, 
  Clock, 
  User, 
  Send, 
  Paperclip, 
  Star,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react';

interface OrganizerContactProps {
  isOpen: boolean;
  onClose: () => void;
  organizerInfo?: {
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
    role: string;
    responseTime: string;
    rating: number;
    totalCampaigns: number;
  };
}

export const OrganizerContact: React.FC<OrganizerContactProps> = ({ 
  isOpen, 
  onClose,
  organizerInfo = {
    name: "Sarah Mitchell",
    email: "sarah.mitchell@talentpool.com",
    phone: "+91 7483868010",
    avatar: "",
    role: "Campaign Manager",
    responseTime: "Usually responds within 2 hours",
    rating: 4.8,
    totalCampaigns: 127
  }
}) => {
  const [messageType, setMessageType] = useState<'question' | 'issue' | 'suggestion' | 'custom'>('question');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSending, setIsSending] = useState(false);

  const messageTemplates = {
    question: {
      subject: "Question about campaign requirements",
      message: "Hi! I have a question about the campaign requirements and would appreciate your guidance on..."
    },
    issue: {
      subject: "Issue with campaign tracking",
      message: "Hello, I'm experiencing an issue with my campaign and need assistance. The problem is..."
    },
    suggestion: {
      subject: "Campaign improvement suggestion",
      message: "Hi! I have a suggestion that could help improve the campaign performance..."
    },
    custom: {
      subject: "",
      message: ""
    }
  };

  const quickQuestions = [
    "How do I track my referral conversions?",
    "When will I receive my commission payment?",
    "Can I modify my referral link?",
    "What are the campaign content guidelines?",
    "How do I access marketing materials?"
  ];

  const handleTemplateSelect = (type: typeof messageType) => {
    setMessageType(type);
    const template = messageTemplates[type];
    setSubject(template.subject);
    setMessage(template.message);
  };

  const handleQuickQuestion = (question: string) => {
    setSubject("Quick Question");
    setMessage(question);
    setMessageType('question');
  };

  const handleFileAttach = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAttachments(prev => [...prev, ...files]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleSendMessage = async () => {
    if (!subject.trim() || !message.trim()) return;
    
    setIsSending(true);
    
    // Simulate sending message
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Reset form
    setSubject('');
    setMessage('');
    setAttachments([]);
    setIsSending(false);
    
    // Show success and close
    alert('Message sent successfully! You\'ll receive a response within 2 hours.');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Contact Campaign Manager</h2>
                <p className="text-blue-100">Get direct support for your campaigns</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column - Organizer Info */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg">Your Campaign Manager</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white font-bold text-xl">
                        {organizerInfo.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg">{organizerInfo.name}</h3>
                    <p className="text-sm text-gray-600">{organizerInfo.role}</p>
                    <div className="flex items-center justify-center space-x-1 mt-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{organizerInfo.rating}</span>
                      <span className="text-xs text-gray-500">({organizerInfo.totalCampaigns} campaigns)</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{organizerInfo.email}</span>
                    </div>
                    {organizerInfo.phone && (
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{organizerInfo.phone}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-3">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{organizerInfo.responseTime}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-medium text-sm mb-3">Quick Questions</h4>
                    <div className="space-y-2">
                      {quickQuestions.map((question, index) => (
                        <button
                          key={index}
                          onClick={() => handleQuickQuestion(question)}
                          className="w-full text-left p-2 text-xs bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Message Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg">Send Message</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Message Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Message Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.keys(messageTemplates).map((type) => (
                        <Button
                          key={type}
                          variant={messageType === type ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleTemplateSelect(type as typeof messageType)}
                          className="justify-start capitalize"
                        >
                          {type === 'question' && <MessageCircle className="h-4 w-4 mr-2" />}
                          {type === 'issue' && <AlertCircle className="h-4 w-4 mr-2" />}
                          {type === 'suggestion' && <CheckCircle className="h-4 w-4 mr-2" />}
                          {type === 'custom' && <Mail className="h-4 w-4 mr-2" />}
                          {type}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Priority Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Priority</label>
                    <div className="flex space-x-3">
                      {(['low', 'medium', 'high'] as const).map((level) => (
                        <Button
                          key={level}
                          variant={priority === level ? "default" : "outline"}
                          size="sm"
                          onClick={() => setPriority(level)}
                          className={`capitalize ${
                            level === 'high' ? 'border-red-200 text-red-600' :
                            level === 'medium' ? 'border-yellow-200 text-yellow-600' :
                            'border-green-200 text-green-600'
                          }`}
                        >
                          {level}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <Input
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Enter message subject..."
                      className="w-full"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <Textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your message here..."
                      rows={6}
                      className="w-full resize-none"
                    />
                  </div>

                  {/* File Attachments */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Attachments (Optional)</label>
                    <div className="space-y-3">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileAttach}
                        className="hidden"
                        id="file-upload"
                        accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                      />
                      <label
                        htmlFor="file-upload"
                        className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 transition-colors"
                      >
                        <Paperclip className="h-5 w-5 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-600">Attach files (images, PDFs, documents)</span>
                      </label>
                      
                      {attachments.length > 0 && (
                        <div className="space-y-2">
                          {attachments.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <span className="text-sm text-gray-700">{file.name}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeAttachment(index)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3 pt-4 border-t">
                    <Button
                      onClick={handleSendMessage}
                      disabled={!subject.trim() || !message.trim() || isSending}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                    >
                      {isSending ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Sending...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </div>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={onClose}
                      disabled={isSending}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
