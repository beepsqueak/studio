'use client';

import * as React from 'react';
import { users, chats as initialChats } from '@/lib/data';
import type { Chat, Message, User } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { SendHorizonal, CircleUserRound } from 'lucide-react';

export default function MessagesPage() {
  const [chats, setChats] = React.useState<Chat[]>(initialChats);
  const [selectedChat, setSelectedChat] = React.useState<Chat>(chats[0]);
  const [newMessage, setNewMessage] = React.useState('');
  const currentUser = users.patient;
  const messageEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedChat.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const message: Message = {
      id: `msg_${Date.now()}`,
      sender: currentUser,
      recipient: selectedChat.contact,
      text: newMessage,
      timestamp: new Date().toISOString(),
    };

    const updatedChats = chats.map((chat) =>
      chat.contact.id === selectedChat.contact.id
        ? { ...chat, messages: [...chat.messages, message] }
        : chat
    );

    setChats(updatedChats);
    setSelectedChat(updatedChats.find(c => c.contact.id === selectedChat.contact.id)!);
    setNewMessage('');
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <h1 className="text-3xl font-bold font-headline mb-4">Messages</h1>
      <div className="flex-1 grid md:grid-cols-[300px_1fr] gap-6 border rounded-lg bg-card/50 overflow-hidden">
        <div className="flex flex-col border-r">
          <div className="p-4 border-b">
            <h2 className="text-xl font-semibold">Contacts</h2>
          </div>
          <ScrollArea className="flex-1">
            {chats.map((chat) => (
              <button
                key={chat.contact.id}
                className={cn(
                  'flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-muted',
                  selectedChat.contact.id === chat.contact.id && 'bg-accent text-accent-foreground'
                )}
                onClick={() => setSelectedChat(chat)}
              >
                <Avatar>
                  <AvatarImage src={chat.contact.avatar} alt={chat.contact.name} />
                  <AvatarFallback><CircleUserRound /></AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold">{chat.contact.name}</p>
                  <p className={cn("text-sm truncate", selectedChat.contact.id === chat.contact.id ? 'text-accent-foreground/80' : 'text-muted-foreground')}>
                    {chat.messages[chat.messages.length - 1].text}
                  </p>
                </div>
              </button>
            ))}
          </ScrollArea>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-3 p-4 border-b">
            <Avatar>
              <AvatarImage src={selectedChat.contact.avatar} alt={selectedChat.contact.name} />
              <AvatarFallback><CircleUserRound /></AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{selectedChat.contact.name}</p>
              <p className="text-sm text-muted-foreground">{selectedChat.contact.role}</p>
            </div>
          </div>
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {selectedChat.messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex items-end gap-2',
                    message.sender.id === currentUser.id ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.sender.id !== currentUser.id && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={message.sender.avatar} />
                      <AvatarFallback><CircleUserRound /></AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-xs rounded-lg p-3 lg:max-w-md',
                      message.sender.id === currentUser.id
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted'
                    )}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
              <div ref={messageEndRef} />
            </div>
          </ScrollArea>
          <div className="p-4 border-t">
            <form className="flex items-center gap-2" onSubmit={handleSendMessage}>
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1"
                autoComplete="off"
              />
              <Button type="submit" size="icon" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <SendHorizonal className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
