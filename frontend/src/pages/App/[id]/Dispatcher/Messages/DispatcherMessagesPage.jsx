import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom"; // Import useSearchParams
import {
  Search,
  Send,
  MoreVertical,
  Paperclip,
  CheckCheck,
  Phone,
  Video,
  MessageSquare,
} from "lucide-react";
import DispatcherSidebar from "../../../../../components/Dispatcher/DispatcherSidebar";

// --- Mock Data ---
const CONVERSATIONS = [
  {
    id: "P-104",
    name: "Sgt. John Miller",
    rank: "Sergeant",
    service: "Police",
    avatar: "JM",
    status: "online",
    lastMessage: "Suspect currently moving southbound on Main St.",
    time: "2m ago",
    unread: 2,
    messages: [
      {
        id: 1,
        sender: "me",
        text: "What is your current 20?",
        time: "10:30 AM",
      },
      {
        id: 2,
        sender: "them",
        text: "Approaching 5th and Main.",
        time: "10:32 AM",
      },
      {
        id: 3,
        sender: "them",
        text: "Suspect currently moving southbound on Main St.",
        time: "10:33 AM",
      },
    ],
  },
  {
    id: "P-105", // Added to match the mock data in Responders Page
    name: "Off. Sarah Chen",
    rank: "Officer",
    service: "Police",
    avatar: "SC",
    status: "online",
    lastMessage: "Patrolling North Sector.",
    time: "5m ago",
    unread: 0,
    messages: [
      { id: 1, sender: "them", text: "Reporting for duty.", time: "08:00 AM" },
    ],
  },
  {
    id: "F-402",
    name: "Capt. Mike Ross",
    rank: "Captain",
    service: "Fire",
    avatar: "MR",
    status: "busy",
    lastMessage: "Hydrant access blocked at scene.",
    time: "15m ago",
    unread: 0,
    messages: [
      {
        id: 1,
        sender: "them",
        text: "We need backup for traffic control.",
        time: "09:15 AM",
      },
      {
        id: 2,
        sender: "me",
        text: "Police units dispatched.",
        time: "09:16 AM",
      },
      {
        id: 3,
        sender: "them",
        text: "Hydrant access blocked at scene.",
        time: "09:45 AM",
      },
    ],
  },
  {
    id: "M-201",
    name: "Para. Emily White",
    rank: "Paramedic",
    service: "Medical",
    avatar: "EW",
    status: "offline",
    lastMessage: "Patient transport complete.",
    time: "1h ago",
    unread: 0,
    messages: [
      {
        id: 1,
        sender: "them",
        text: "En route to General Hospital.",
        time: "08:00 AM",
      },
      {
        id: 2,
        sender: "them",
        text: "Patient transport complete.",
        time: "09:00 AM",
      },
    ],
  },
];

export default function DispatcherMessagesPage() {
  const [searchParams] = useSearchParams(); // Read URL parameters
  const initialChatId = searchParams.get("chat"); // Get 'chat' param

  const [activeChatId, setActiveChatId] = useState(initialChatId || null);
  const [inputText, setInputText] = useState("");

  // Update active chat if URL changes
  useEffect(() => {
    if (initialChatId) {
      setActiveChatId(initialChatId);
    }
  }, [initialChatId]);

  // Find the full object of the active conversation
  const activeChat = CONVERSATIONS.find((c) => c.id === activeChatId);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    console.log(`Sending to ${activeChatId}: ${inputText}`);
    setInputText("");
  };

  const getStatusDot = (status) => {
    switch (status) {
      case "online":
        return "bg-emerald-500";
      case "busy":
        return "bg-orange-500";
      case "offline":
        return "bg-zinc-500";
      default:
        return "bg-zinc-500";
    }
  };

  return (
    <div className="h-screen bg-zinc-950 font-sans text-zinc-200 flex overflow-hidden">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 flex">
        {/* Left Side: Conversation List */}
        <div className="w-80 border-r border-zinc-800 flex flex-col bg-zinc-900/30">
          <div className="p-6">
            <h1 className="text-xl font-bold text-white mb-4">Messages</h1>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none placeholder:text-zinc-600"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 space-y-1">
            {CONVERSATIONS.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveChatId(chat.id)}
                className={`w-full flex items-start gap-3 p-3 rounded-xl transition-all ${
                  activeChatId === chat.id
                    ? "bg-zinc-800 border border-zinc-700"
                    : "hover:bg-zinc-900 border border-transparent"
                }`}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-zinc-400">
                    {chat.avatar}
                  </div>
                  <div
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-zinc-900 ${getStatusDot(
                      chat.status
                    )}`}
                  />
                </div>

                <div className="flex-1 text-left min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span
                      className={`font-medium text-sm truncate ${
                        activeChatId === chat.id
                          ? "text-white"
                          : "text-zinc-300"
                      }`}
                    >
                      {chat.name}
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {chat.time}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 truncate">
                    {chat.lastMessage}
                  </p>
                </div>

                {chat.unread > 0 && (
                  <div className="min-w-[16px] h-4 rounded-full bg-blue-600 flex items-center justify-center text-[9px] font-bold text-white px-1">
                    {chat.unread}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Chat Window */}
        {activeChat ? (
          <div className="flex-1 flex flex-col bg-zinc-950">
            {/* Chat Header */}
            <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-xs text-zinc-400">
                  {activeChat.avatar}
                </div>
                <div>
                  <h2 className="font-bold text-sm text-white">
                    {activeChat.name}
                  </h2>
                  <p className="text-xs text-zinc-500 flex items-center gap-1">
                    {activeChat.rank} • {activeChat.service}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-zinc-400">
                <button className="hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="hover:text-white transition-colors">
                  <Video className="w-5 h-5" />
                </button>
                <button className="hover:text-white transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="flex justify-center">
                <span className="text-[10px] font-bold text-zinc-600 bg-zinc-900 px-3 py-1 rounded-full uppercase">
                  Today
                </span>
              </div>

              {activeChat.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "me" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm ${
                      msg.sender === "me"
                        ? "bg-blue-600 text-white rounded-br-sm"
                        : "bg-zinc-800 text-zinc-200 rounded-bl-sm"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div
                      className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
                        msg.sender === "me" ? "text-blue-200" : "text-zinc-500"
                      }`}
                    >
                      {msg.time}
                      {msg.sender === "me" && (
                        <CheckCheck className="w-3 h-3" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-zinc-900/20 border-t border-zinc-800">
              <form
                onSubmit={handleSendMessage}
                className="flex items-center gap-3"
              >
                <button
                  type="button"
                  className="p-2 text-zinc-400 hover:text-white transition-colors"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none placeholder:text-zinc-600 transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-zinc-500">
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="w-8 h-8 opacity-50" />
            </div>
            <p>Select a conversation or Responder to start messaging</p>
          </div>
        )}
      </main>
    </div>
  );
}
