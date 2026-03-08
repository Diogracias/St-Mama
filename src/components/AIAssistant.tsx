import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, ShieldAlert, ExternalLink, RefreshCw, Phone, Mail } from 'lucide-react';
import { Message, processAIResponse, SUPPORT_CHANNELS, getHandoffMessage } from '../lib/ai-assistant';
import { Link } from 'react-router-dom';

export const AIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: "Hello! I'm your St. Mama Assistant. How can I help you with our products or distribution services today?"
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim() || isTyping) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input.trim()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI thinking
        await new Promise(resolve => setTimeout(resolve, 800));

        const aiResponse = await processAIResponse(userMsg.content);
        const assistantMsg: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: aiResponse.content || "I'm sorry, I couldn't process that.",
            type: aiResponse.type
        };

        setMessages(prev => [...prev, assistantMsg]);
        setIsTyping(false);
    };

    const resetChat = () => {
        setMessages([
            {
                id: Date.now().toString(),
                role: 'assistant',
                content: "Chat reset. How can I help you navigate our services?"
            }
        ]);
    };

    return (
        <div className="relative z-[60]">
            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300
                    ${isOpen ? 'bg-slate-900 text-white' : 'bg-brand-600 text-white hover:bg-brand-700'}
                `}
            >
                {isOpen ? <X size={28} /> : <div className="relative"><MessageSquare size={28} /><span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span></div>}
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="absolute bottom-20 right-0 w-[400px] h-[600px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-5 bg-brand-900 text-white flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-brand-800 rounded-xl flex items-center justify-center">
                                    <Bot size={24} className="text-brand-400" />
                                </div>
                                <div>
                                    <div className="font-bold text-sm">St. Mama Assistant</div>
                                    <div className="text-[10px] text-brand-300 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Online | Safety-First
                                    </div>
                                </div>
                            </div>
                            <button onClick={resetChat} className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="Reset Chat">
                                <RefreshCw size={18} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-brand-600 text-white' : 'bg-white border border-slate-100 shadow-sm text-brand-900'}`}>
                                            {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                                        </div>
                                        <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                            ? 'bg-brand-600 text-white rounded-tr-none'
                                            : msg.type === 'safety_handoff'
                                                ? 'bg-red-50 text-red-900 border border-red-100 rounded-tl-none'
                                                : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                                            }`}>
                                            {msg.type === 'safety_handoff' && <ShieldAlert size={18} className="text-red-600 mb-2" />}

                                            <div dangerouslySetInnerHTML={{ __html: msg.content.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-brand-600 font-bold underline" target="_blank">$1</a>') }} />

                                            {/* Action Buttons for Handoffs */}
                                            {(msg.type === 'safety_handoff' || msg.type === 'handoff_links') && (
                                                <div className="mt-4 pt-4 border-t border-slate-200/50 space-y-2">
                                                    <a
                                                        href={getHandoffMessage("Medical Inquiry Handover")}
                                                        target="_blank"
                                                        className="flex items-center justify-between w-full p-2 bg-green-500 text-white rounded-lg text-xs font-bold hover:bg-green-600 transition-colors"
                                                    >
                                                        <span>Talk to Human Expert (WhatsApp)</span>
                                                        <ExternalLink size={14} />
                                                    </a>
                                                    <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                                                        <div className="flex items-center gap-1 text-slate-500"><Phone size={10} /> {SUPPORT_CHANNELS.phone}</div>
                                                        <div className="flex items-center gap-1 text-slate-500"><Mail size={10} /> Support Email</div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white border border-slate-100 p-4 rounded-2xl flex gap-1">
                                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-100"></div>
                                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-200"></div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-100">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Ask about products, distribution..."
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-4 pr-12 text-sm outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isTyping}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-600 text-white rounded-xl flex items-center justify-center hover:bg-brand-700 transition-colors disabled:opacity-50"
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                            <p className="text-[9px] text-center text-slate-400 mt-3 font-medium">Business assistant only. Not for medical advice.</p>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
