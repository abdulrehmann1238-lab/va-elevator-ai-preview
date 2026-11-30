import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Sparkles,
  Send,
  Plus,
  Trash2,
  Edit2,
  Copy,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Check,
  FileText,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Info,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  BookOpen,
} from 'lucide-react';
import { ChatMessage, ChatSourceCitation } from '../../types';

export const AssistantPage: React.FC = () => {
  const {
    conversations,
    activeConversationId,
    activeConversation,
    createConversation,
    sendMessage,
    deleteConversation,
    renameConversation,
    isGeneratingResponse,
    openDocumentPreview,
    showToast,
  } = useApp();

  const [inputText, setInputText] = useState('');
  const [editingConvId, setEditingConvId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ [msgId: string]: 'up' | 'down' }>({});
  const [selectedCitation, setSelectedCitation] = useState<ChatSourceCitation | null>(null);
  const [isSidebarDrawerOpen, setIsSidebarDrawerOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages, isGeneratingResponse]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isGeneratingResponse) return;
    const query = inputText;
    setInputText('');
    await sendMessage(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleCopy = (text: string, msgId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(msgId);
    showToast('Response copied to clipboard.');
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  const handleFeedback = (msgId: string, type: 'up' | 'down') => {
    setFeedback(prev => ({ ...prev, [msgId]: type }));
    showToast(type === 'up' ? 'Feedback recorded: Helpful!' : 'Feedback recorded: We will improve this answer.');
  };

  const handleStartRename = (id: string, currentTitle: string) => {
    setEditingConvId(id);
    setEditingTitle(currentTitle);
  };

  const handleSaveRename = (id: string) => {
    if (editingTitle.trim()) {
      renameConversation(id, editingTitle);
    }
    setEditingConvId(null);
  };

  const examplePrompts = [
    'What is our process for elevator modernization projects?',
    'What are our standard service rates?',
    'What is required for a public bid submission?',
    'What are the safety requirements for technicians?',
    'Show me our standard modernization proposal language.',
  ];

  return (
    <div className="h-[calc(100vh-5rem)] flex flex-col lg:flex-row bg-white rounded-2xl border border-[#E7E5DF] overflow-hidden shadow-subtle font-sans">
      {/* Mobile Drawer Backdrop */}
      {isSidebarDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-xs"
          onClick={() => setIsSidebarDrawerOpen(false)}
        />
      )}

      {/* Left Conversations Sidebar */}
      <div
        className={`w-72 bg-[#F0EFEA] border-r border-[#E7E5DF] flex flex-col flex-shrink-0 transition-all duration-300 z-50 lg:static fixed inset-y-0 left-0 ${
          isSidebarDrawerOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Header & New Chat Button */}
        <div className="p-3.5 border-b border-[#E7E5DF] flex items-center justify-between">
          <button
            onClick={() => {
              createConversation();
              setIsSidebarDrawerOpen(false);
            }}
            className="w-full flex items-center justify-center space-x-2 py-2 px-3 bg-[#263C50] hover:bg-[#1C2E3E] text-white rounded-xl text-xs font-semibold shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>New Conversation</span>
          </button>
          <button
            onClick={() => setIsSidebarDrawerOpen(false)}
            className="lg:hidden p-1.5 text-[#737A83] hover:text-[#252B33] ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
          <p className="px-2.5 py-1 text-[10px] font-bold text-[#737A83] uppercase tracking-wider">
            Chat History
          </p>
          {conversations.map(conv => {
            const isActive = conv.id === activeConversationId;
            return (
              <div
                key={conv.id}
                className={`group relative flex items-center justify-between p-2.5 rounded-xl text-xs cursor-pointer transition-all ${
                  isActive
                    ? 'bg-white text-[#263C50] font-semibold shadow-xs border border-[#E7E5DF]'
                    : 'text-[#252B33] hover:bg-white/60'
                }`}
                onClick={() => {
                  useApp().activeConversationId = conv.id;
                  setIsSidebarDrawerOpen(false);
                }}
              >
                {editingConvId === conv.id ? (
                  <div className="flex items-center w-full space-x-1" onClick={e => e.stopPropagation()}>
                    <input
                      type="text"
                      value={editingTitle}
                      onChange={e => setEditingTitle(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') handleSaveRename(conv.id);
                        if (e.key === 'Escape') setEditingConvId(null);
                      }}
                      autoFocus
                      className="w-full px-2 py-1 bg-white border border-[#263C50] rounded text-xs outline-none"
                    />
                    <button
                      onClick={() => handleSaveRename(conv.id)}
                      className="p-1 text-[#66866E]"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center space-x-2 min-w-0">
                      <Sparkles className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? 'text-[#B48C65]' : 'text-[#647F91]'}`} />
                      <span className="truncate">{conv.title}</span>
                    </div>

                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          handleStartRename(conv.id, conv.title);
                        }}
                        className="p-1 text-[#737A83] hover:text-[#252B33] rounded"
                        title="Rename"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      {conversations.length > 1 && (
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            deleteConversation(conv.id);
                          }}
                          className="p-1 text-[#737A83] hover:text-[#B96C65] rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Knowledge Indicator Box */}
        <div className="p-3 border-t border-[#E7E5DF] bg-[#F7F6F2]">
          <div className="flex items-center space-x-2 text-[11px] text-[#737A83]">
            <ShieldCheck className="w-4 h-4 text-[#66866E]" />
            <span>248 Documents Verified</span>
          </div>
          <p className="text-[10px] text-[#9DA4AD] mt-0.5">
            ASME A17.1 & OSHA compliant
          </p>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-white min-w-0 relative">
        {/* Chat Header */}
        <div className="h-14 px-4 sm:px-6 border-b border-[#E7E5DF] flex items-center justify-between bg-white">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsSidebarDrawerOpen(true)}
              className="lg:hidden p-1.5 text-[#737A83] hover:text-[#252B33] rounded-lg border border-[#E7E5DF]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="w-8 h-8 rounded-xl bg-[#263C50] text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4 text-[#B48C65]" />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm sm:text-base text-[#263C50] leading-none">
                VA Elevator Assistant
              </h2>
              <span className="text-[11px] text-[#737A83]">
                Your internal company knowledge expert.
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="hidden sm:inline-flex items-center text-[11px] font-medium text-[#66866E] bg-[#66866E]/10 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#66866E] mr-1.5 animate-pulse" />
              Live Knowledge Store
            </span>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {(!activeConversation || activeConversation.messages.length === 0) ? (
            /* Initial Chat Welcome State */
            <div className="max-w-2xl mx-auto py-8 sm:py-12 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-[#263C50] text-white flex items-center justify-center mx-auto shadow-elevated">
                <Sparkles className="w-8 h-8 text-[#B48C65]" />
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-2xl text-[#263C50]">
                  How can I help you today?
                </h3>
                <p className="text-sm text-[#737A83] max-w-lg mx-auto">
                  Ask questions about VA Elevator&apos;s procedures, service operations, pricing, safety
                  requirements, proposals or company documents.
                </p>
              </div>

              {/* Sample Prompts */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                {examplePrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendMessage(prompt)}
                    className="p-3.5 rounded-xl bg-[#F7F6F2] hover:bg-[#F0EFEA] border border-[#E7E5DF] hover:border-[#263C50] text-xs font-medium text-[#252B33] transition-all flex items-center justify-between group shadow-2xs"
                  >
                    <span>{prompt}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#9DA4AD] group-hover:text-[#263C50] group-hover:translate-x-0.5 transition-transform flex-shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Conversation Messages */
            activeConversation.messages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {/* Sender avatar & label */}
                <div className="flex items-center space-x-2 mb-1 text-[11px] text-[#737A83]">
                  {msg.sender === 'user' ? (
                    <span className="font-semibold text-[#252B33]">You</span>
                  ) : (
                    <div className="flex items-center space-x-1.5">
                      <div className="w-4 h-4 rounded bg-[#263C50] text-white flex items-center justify-center text-[9px] font-bold">
                        VA
                      </div>
                      <span className="font-semibold text-[#263C50]">VA Elevator Assistant</span>
                    </div>
                  )}
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[90%] sm:max-w-[85%] rounded-2xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed shadow-subtle ${
                    msg.sender === 'user'
                      ? 'bg-[#263C50] text-white rounded-tr-xs'
                      : 'bg-[#F7F6F2] text-[#252B33] border border-[#E7E5DF] rounded-tl-xs space-y-4'
                  }`}
                >
                  {/* Prose Content */}
                  <div className="whitespace-pre-line leading-relaxed">
                    {msg.text}
                  </div>

                  {/* Structured Data: Pricing Table */}
                  {msg.structuredData?.type === 'pricing-table' && msg.structuredData.headers && (
                    <div className="pt-2 space-y-2">
                      <div className="overflow-x-auto rounded-xl border border-[#E7E5DF] bg-white">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-[#F0EFEA] border-b border-[#E7E5DF] text-[#263C50] font-semibold">
                              {msg.structuredData.headers.map((h, i) => (
                                <th key={i} className="p-2.5 font-bold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E7E5DF]">
                            {msg.structuredData.rows?.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-[#F7F6F2]">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`p-2.5 ${
                                      cIdx === 1 ? 'font-mono font-bold text-[#263C50]' : 'text-[#252B33]'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Structured Data: Workflow Steps */}
                  {msg.structuredData?.type === 'workflow-steps' && msg.structuredData.steps && (
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {msg.structuredData.steps.map((st, i) => (
                        <div key={i} className="p-2.5 bg-white rounded-lg border border-[#E7E5DF]">
                          <span className="font-bold text-[#263C50] text-xs block mb-0.5">
                            {st.step}
                          </span>
                          <span className="text-[11px] text-[#737A83] block">
                            {st.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Structured Data: Checklist */}
                  {msg.structuredData?.type === 'checklist' && msg.structuredData.checklist && (
                    <div className="pt-2 bg-white rounded-xl border border-[#E7E5DF] p-3 space-y-2">
                      <p className="font-semibold text-xs text-[#263C50]">Verification Checklist:</p>
                      <div className="space-y-1.5">
                        {msg.structuredData.checklist.map((item, i) => (
                          <div key={i} className="flex items-start space-x-2 text-xs">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#66866E] mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Notice/Disclaimer Box */}
                  {msg.structuredData?.notice && (
                    <div className="p-2.5 rounded-lg bg-[#C69A5C]/10 border border-[#C69A5C]/30 text-[11px] text-[#8C6527] flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 text-[#C69A5C]" />
                      <span>{msg.structuredData.notice}</span>
                    </div>
                  )}

                  {/* Source Citations */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="pt-3 border-t border-[#E7E5DF] space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-[#737A83]">
                        <span className="font-semibold text-[#263C50] flex items-center">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#66866E] mr-1.5" />
                          Based on {msg.sources.length} company sources:
                        </span>
                        <span className="text-[10px]">Click source to preview document</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {msg.sources.map(src => (
                          <button
                            key={src.id}
                            onClick={() => {
                              setSelectedCitation(src);
                              openDocumentPreview(src.documentName);
                            }}
                            className="px-2.5 py-1.5 bg-white hover:bg-[#F0EFEA] border border-[#E7E5DF] hover:border-[#263C50] rounded-lg text-xs font-medium text-[#263C50] flex items-center shadow-2xs transition-colors group"
                          >
                            <FileText className="w-3.5 h-3.5 text-[#647F91] mr-1.5 group-hover:text-[#263C50]" />
                            <span>{src.documentName}</span>
                            <ExternalLink className="w-2.5 h-2.5 ml-1 text-[#9DA4AD] group-hover:text-[#263C50]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Assistant Response Actions (Copy, Regenerate, Thumbs) */}
                {msg.sender === 'assistant' && (
                  <div className="flex items-center space-x-2 mt-1.5 text-[#737A83] text-xs">
                    <button
                      onClick={() => handleCopy(msg.text, msg.id)}
                      className="p-1 hover:text-[#252B33] rounded transition-colors flex items-center space-x-1"
                      title="Copy response"
                    >
                      {copiedMessageId === msg.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#66866E]" />
                          <span className="text-[10px] text-[#66866E]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="text-[10px]">Copy</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => sendMessage(activeConversation.messages[activeConversation.messages.length - 2]?.text || msg.text)}
                      className="p-1 hover:text-[#252B33] rounded transition-colors flex items-center space-x-1"
                      title="Regenerate response"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span className="text-[10px]">Regenerate</span>
                    </button>
                    <div className="h-3 w-px bg-[#E7E5DF] mx-1" />
                    <button
                      onClick={() => handleFeedback(msg.id, 'up')}
                      className={`p-1 hover:text-[#66866E] rounded transition-colors ${
                        feedback[msg.id] === 'up' ? 'text-[#66866E]' : ''
                      }`}
                      title="Helpful"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleFeedback(msg.id, 'down')}
                      className={`p-1 hover:text-[#B96C65] rounded transition-colors ${
                        feedback[msg.id] === 'down' ? 'text-[#B96C65]' : ''
                      }`}
                      title="Not helpful"
                    >
                      <ThumbsDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))
          )}

          {/* Thinking / Searching Indicator */}
          {isGeneratingResponse && (
            <div className="flex flex-col items-start space-y-2 animate-fade-in">
              <div className="flex items-center space-x-2 text-[11px] text-[#737A83]">
                <div className="w-4 h-4 rounded bg-[#263C50] text-white flex items-center justify-center text-[9px] font-bold">
                  VA
                </div>
                <span className="font-semibold text-[#263C50]">VA Elevator Assistant</span>
              </div>
              <div className="bg-[#F7F6F2] border border-[#E7E5DF] rounded-2xl rounded-tl-xs p-4 text-xs text-[#252B33] space-y-2 shadow-xs">
                <div className="flex items-center space-x-2 text-[#263C50] font-semibold">
                  <div className="w-2 h-2 rounded-full bg-[#B48C65] animate-ping" />
                  <span>Searching company knowledge & retrieving sources...</span>
                </div>
                <div className="flex items-center space-x-2 text-[11px] text-[#737A83]">
                  <FileText className="w-3 h-3 text-[#647F91]" />
                  <span>Scanning Modernization SOPs, Pricing Schedules & Safety Codes...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-[#E7E5DF] bg-white">
          <form onSubmit={handleSubmit} className="relative">
            <textarea
              ref={textareaRef}
              rows={2}
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about VA Elevator procedures, service pricing, safety rules, proposals..."
              disabled={isGeneratingResponse}
              className="w-full pl-4 pr-24 py-3 bg-[#F7F6F2] hover:bg-[#F0EFEA] focus:bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none resize-none transition-colors"
            />
            <div className="absolute right-2.5 bottom-3.5 flex items-center space-x-2">
              <button
                type="submit"
                disabled={!inputText.trim() || isGeneratingResponse}
                className="p-2 bg-[#263C50] hover:bg-[#1C2E3E] disabled:bg-[#9DA4AD] text-white rounded-lg shadow-xs transition-colors flex items-center justify-center cursor-pointer"
                title="Send (Enter)"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
          <div className="mt-1.5 flex items-center justify-between text-[10px] text-[#737A83] px-1">
            <span>Press <kbd className="font-mono bg-[#F0EFEA] px-1 rounded">Enter</kbd> to send, <kbd className="font-mono bg-[#F0EFEA] px-1 rounded">Shift + Enter</kbd> for new line</span>
            <span>All responses grounded in verified VA Elevator records</span>
          </div>
        </div>
      </div>
    </div>
  );
};
