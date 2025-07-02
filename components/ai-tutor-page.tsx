'use client';

import type React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/language-context';
import {
  BookOpen,
  Bot,
  Code,
  Lightbulb,
  Send,
  Target,
  User,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export function AITutorPage() {
  const { t, isLoaded } = useLanguage();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Initialize messages when language is loaded
  useEffect(() => {
    if (isLoaded) {
      setMessages([
        {
          id: '1',
          content: t('aiTutorWelcome'),
          role: 'assistant',
          timestamp: new Date(),
        },
      ]);
    }
  }, [isLoaded, t]);

  const quickPrompts = [
    {
      icon: <BookOpen className='h-5 w-5' />,
      title: t('learningPath'),
      prompt: t('learningPathPrompt'),
    },
    {
      icon: <Code className='h-5 w-5' />,
      title: t('codeReview'),
      prompt: t('codeReviewPrompt'),
    },
    {
      icon: <Target className='h-5 w-5' />,
      title: t('careerGuidance'),
      prompt: t('careerGuidancePrompt'),
    },
    {
      icon: <Lightbulb className='h-5 w-5' />,
      title: t('projectIdeas'),
      prompt: t('projectIdeasPrompt'),
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: input,
          history: messages,
        }),
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.message,
        role: 'assistant',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: t('errorMessage'),
        role: 'assistant',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  if (!isLoaded) {
    return (
      <div className='min-h-screen flex flex-col'>
        <div className='container mx-auto px-4 py-4 sm:py-8 max-w-4xl flex-1 flex flex-col'>
          <div className='text-center mb-6 sm:mb-8'>
            <div className='flex items-center justify-center space-x-3 mb-4'>
              <div className='h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-800 dark:to-pink-800 animate-pulse'></div>
              <div className='h-8 w-32 bg-slate-200 dark:bg-slate-700 rounded animate-pulse'></div>
            </div>
            <div className='h-6 w-96 mx-auto bg-slate-200 dark:bg-slate-700 rounded animate-pulse'></div>
          </div>
          <div className='bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg flex-1 flex flex-col shadow-sm min-h-0'>
            <div className='flex-1 p-6 space-y-4'>
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className='h-16 bg-slate-200 dark:bg-slate-700 rounded-lg animate-pulse'
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen flex flex-col'>
      <div className='container mx-auto px-4 py-4 sm:py-8 max-w-4xl flex-1 flex flex-col'>
        <div className='text-center mb-6 sm:mb-8'>
          <div className='flex items-center justify-center space-x-3 mb-4'>
            <div className='h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center'>
              <Bot className='h-5 w-5 sm:h-6 sm:w-6 text-white' />
            </div>
            <h1 className='text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white'>
              {t('aiTutorTitle')}
            </h1>
          </div>
          <p className='text-slate-600 dark:text-slate-400 text-base sm:text-lg px-4'>
            {t('aiTutorDescription')}
          </p>
        </div>

        {messages.length === 1 && (
          <div className='mb-6 sm:mb-8'>
            <h2 className='text-lg font-semibold text-slate-900 dark:text-white mb-4 text-center sm:text-left'>
              {t('quickStart')}
            </h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4'>
              {quickPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickPrompt(prompt.prompt)}
                  className='flex items-start space-x-3 p-3 sm:p-4 bg-white hover:bg-slate-50 dark:bg-slate-800/50 border border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600 rounded-lg transition-colors text-left shadow-sm'
                >
                  <div className='text-purple-400 flex-shrink-0 mt-0.5'>
                    {prompt.icon}
                  </div>
                  <div className='min-w-0'>
                    <div className='font-medium text-slate-900 dark:text-white text-sm sm:text-base'>
                      {prompt.title}
                    </div>
                    <div className='text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2'>
                      {prompt.prompt}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className='bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg flex-1 flex flex-col shadow-sm min-h-0'>
          <div className='flex-1 overflow-y-auto p-3 sm:p-6 space-y-4 sm:space-y-6 min-h-0'>
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex items-start space-x-2 sm:space-x-3 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className='h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0'>
                    <Bot className='h-3 w-3 sm:h-4 sm:w-4 text-white' />
                  </div>
                )}
                <div
                  className={`max-w-[85%] sm:max-w-[80%] rounded-lg p-3 sm:p-4 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                  }`}
                >
                  <p className='whitespace-pre-wrap text-sm sm:text-base leading-relaxed'>
                    {message.content}
                  </p>
                </div>
                {message.role === 'user' && (
                  <div className='h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0'>
                    <User className='h-3 w-3 sm:h-4 sm:w-4 text-white' />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className='flex items-start space-x-2 sm:space-x-3'>
                <div className='h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0'>
                  <Bot className='h-3 w-3 sm:h-4 sm:w-4 text-white' />
                </div>
                <div className='bg-slate-100 dark:bg-slate-700 rounded-lg p-3 sm:p-4'>
                  <div className='flex space-x-1'>
                    <div className='w-2 h-2 bg-slate-500 dark:bg-slate-400 rounded-full animate-bounce'></div>
                    <div
                      className='w-2 h-2 bg-slate-500 dark:bg-slate-400 rounded-full animate-bounce'
                      style={{ animationDelay: '0.1s' }}
                    ></div>
                    <div
                      className='w-2 h-2 bg-slate-500 dark:bg-slate-400 rounded-full animate-bounce'
                      style={{ animationDelay: '0.2s' }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className='p-3 sm:p-6 border-t border-slate-200 dark:border-slate-700 flex-shrink-0'
          >
            <div className='flex space-x-2 sm:space-x-3'>
              <Input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={t('askAnything')}
                className='flex-1 bg-white border-slate-300 text-slate-900 placeholder-slate-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400 text-sm sm:text-base'
                disabled={isLoading}
              />
              <Button
                type='submit'
                disabled={isLoading || !input.trim()}
                className='flex-shrink-0'
              >
                <Send className='h-4 w-4' />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
