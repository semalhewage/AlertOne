import React, { useState } from "react";
import {
  Search,
  Send,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  CheckCheck,
} from "lucide-react";
import ResponderSidebar from "../../../../../../components/Responder/ResponderSidebar";

const CONVERSATIONS = [
  {
    id: "DISPATCH",
    name: "Central Dispatch",
    role: "HQ",
    status: "online",
    lastMessage: "Please confirm arrival at scene.",
    time: "2m ago",
    unread: 1,
    messages: [
      {
        id: 1,
        sender: "them",
        text: "Unit P-104, respond to 123 Main St.",
        time: "10:00 AM",
      },
      { id: 2, sender: "me", text: "10-4, en route.", time: "10:01 AM" },
      {
        id: 3,
        sender: "them",
        text: "Please confirm arrival at scene.",
        time: "10:15 AM",
      },
    ],
  },
  {
    id: "P-105",
    name: "Off. Sarah Chen",
    role: "Police Unit",
    status: "busy",
    lastMessage: "I'll take the back entrance.",
    time: "10m ago",
    unread: 0,
    messages: [
      {
        id: 1,
        sender: "me",
        text: "Approaching from North side.",
        time: "10:05 AM",
      },
      {
        id: 2,
        sender: "them",
        text: "I'll take the back entrance.",
        time: "10:06 AM",
      },
    ],
  },
];

export default function ResponderMessagesPage() {
  const [activeChatId, setActiveChatId] = useState("DISPATCH");
  const [inputText, setInputText] = useState("");
  const activeChat = CONVERSATIONS.find((c) => c.id === activeChatId);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    console.log(`Sent: ${inputText}`);
    setInputText("");
  };

  return (
    <div className="h-screen bg-zinc-950 font-sans text-zinc-200 flex overflow-hidden">
      <ResponderSidebar />
      <main className="flex-1 ml-64 flex">
        {/* Left: List */}
        <div className="w-80 border-r border-zinc-800 flex flex-col bg-zinc-900/30">
          <div className="p-6">
            <h1 className="text-xl font-bold text-white mb-4">Messages</h1>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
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
                <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-zinc-400">
                  {chat.name.charAt(0)}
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
                  <div className="min-w-[16px] h-4 rounded-full bg-emerald-600 flex items-center justify-center text-[9px] font-bold text-white px-1">
                    {chat.unread}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Chat */}
        {activeChat ? (
          <div className="flex-1 flex flex-col bg-zinc-950">
            <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-xs text-zinc-400">
                  {activeChat.name.charAt(0)}
                </div>
                <div>
                  <h2 className="font-bold text-sm text-white">
                    {activeChat.name}
                  </h2>
                  <p className="text-xs text-emerald-500">{activeChat.role}</p>
                </div>
              </div>
              <div className="flex gap-4 text-zinc-400">
                <Phone className="w-5 h-5 cursor-pointer hover:text-white" />
                <Video className="w-5 h-5 cursor-pointer hover:text-white" />
                <MoreVertical className="w-5 h-5 cursor-pointer hover:text-white" />
              </div>
            </header>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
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
                        ? "bg-emerald-600 text-white rounded-br-sm"
                        : "bg-zinc-800 text-zinc-200 rounded-bl-sm"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div
                      className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
                        msg.sender === "me"
                          ? "text-emerald-200"
                          : "text-zinc-500"
                      }`}
                    >
                      {msg.time}{" "}
                      {msg.sender === "me" && (
                        <CheckCheck className="w-3 h-3" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-zinc-900/20 border-t border-zinc-800">
              <form
                onSubmit={handleSendMessage}
                className="flex items-center gap-3"
              >
                <button
                  type="button"
                  className="p-2 text-zinc-400 hover:text-white"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500 transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-zinc-500">
            Select a chat
          </div>
        )}
      </main>
    </div>
  );
}
