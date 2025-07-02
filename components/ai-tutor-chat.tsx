'use client';

import type React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/language-context';
import { Bot, Send, User } from 'lucide-react';
import { useState } from 'react';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export function AITutorChat() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: t('aiTutorChatWelcome'),
      role: 'assistant',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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

  return (
    <div className='flex flex-col' style={{ height: 'calc(100% - 53px)' }}>
      <div className='flex-1 overflow-y-auto p-4 space-y-4'>
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex items-start space-x-2 ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.role === 'assistant' && (
              <div className='h-8 w-8 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0'>
                <Bot className='h-4 w-4 text-white' />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
              }`}
            >
              <pre className='text-sm whitespace-pre-wrap break-words'>
                {message.content}
              </pre>
            </div>
            {message.role === 'user' && (
              <div className='h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0'>
                <User className='h-4 w-4 text-white' />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className='flex items-start space-x-2'>
            <div className='h-8 w-8 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0'>
              <Bot className='h-4 w-4 text-white' />
            </div>
            <div className='bg-slate-100 dark:bg-slate-700 rounded-lg p-3'>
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
      </div>

      <form
        onSubmit={handleSubmit}
        className='p-4 border-t border-slate-200 dark:border-slate-700'
      >
        <div className='flex space-x-2'>
          <Input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={t('askAnything')}
            className='flex-1 bg-white border-slate-300 text-slate-900 placeholder-slate-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400'
            disabled={isLoading}
          />
          <Button type='submit' disabled={isLoading || !input.trim()}>
            <Send className='h-4 w-4' />
          </Button>
        </div>
      </form>
    </div>
  );
}
