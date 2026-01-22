import React, { useState, useEffect, useRef } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import {
  Send,
  Search,
  MoreVertical,
  Circle,
  User,
  Loader2,
} from "lucide-react";
import ResponderSidebar from "../../../../../components/Responder/ResponderSidebar";
import { api } from "../../../../../utils/api";
import socketService from "../../../../../utils/socket";

export default function ResponderMessagesPage() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [conversations, setConversations] = useState([]);
  const [allDispatchers, setAllDispatchers] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(new Set());
  const [typingUsers, setTypingUsers] = useState(new Set());
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const selectedConversationRef = useRef(null);

  useEffect(() => {
    selectedConversationRef.current = selectedConversation;
  }, [selectedConversation]);

  useEffect(() => {
    fetchConversations();
    fetchAllDispatchers();
    const socket = socketService.connect(id);

    socket.on("new-message", handleNewMessage);
    socket.on("user-online", handleUserOnline);
    socket.on("user-offline", handleUserOffline);
    socket.on("typing-status", handleTypingStatus);

    return () => {
      socket.off("new-message", handleNewMessage);
      socket.off("user-online", handleUserOnline);
      socket.off("user-offline", handleUserOffline);
      socket.off("typing-status", handleTypingStatus);
    };
  }, [id]);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation.otherUser._id);
    }
  }, [selectedConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchConversations = async () => {
    try {
      const data = await api.messages.getConversations(id);
      setConversations(data);
    } catch (error) {
      console.error("Failed to fetch conversations:", error);
    }
  };

  const fetchAllDispatchers = async () => {
    try {
      const users = await api.users.getAll();

      const dispatchers = users.filter(
        (u) => u.role === "Dispatcher" && u._id !== id,
      );
      setAllDispatchers(dispatchers);

      const chatUserId = searchParams.get("chat");
      if (chatUserId) {
        const targetUser = dispatchers.find((d) => d._id === chatUserId);
        if (targetUser) {
          setSelectedConversation({
            otherUser: targetUser,
            lastMessage: null,
            unreadCount: 0,
          });
          setSearchParams({});
        }
      }
    } catch (error) {
      console.error("Failed to fetch dispatchers:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMessages = async (otherUserId) => {
    try {
      const data = await api.messages.getMessages(id, otherUserId);
      setMessages(data);
      await api.messages.markConversationAsRead(id, otherUserId);
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    }
  };

  const handleNewMessage = (message) => {
    const currentConversation = selectedConversationRef.current;
    // Only process messages FROM the other user (not messages we sent)
    if (
      currentConversation &&
      message.sender._id === currentConversation.otherUser._id
    ) {
      setMessages((prev) => {
        // Prevent duplicates
        if (prev.some((m) => m._id === message._id)) {
          return prev;
        }
        return [...prev, message];
      });
      api.messages.markAsRead(message._id);
    }
    fetchConversations();
  };

  const handleUserOnline = (userId) => {
    setOnlineUsers((prev) => new Set([...prev, userId]));
  };

  const handleUserOffline = (userId) => {
    setOnlineUsers((prev) => {
      const newSet = new Set(prev);
      newSet.delete(userId);
      return newSet;
    });
  };

  const handleTypingStatus = ({ userId, isTyping }) => {
    setTypingUsers((prev) => {
      const newSet = new Set(prev);
      if (isTyping) {
        newSet.add(userId);
      } else {
        newSet.delete(userId);
      }
      return newSet;
    });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation || isSending) return;

    setIsSending(true);
    try {
      const messageData = {
        sender: id,
        receiver: selectedConversation.otherUser._id,
        content: newMessage.trim(),
      };

      const sentMessage = await api.messages.sendMessage(messageData);
      setMessages((prev) => [...prev, sentMessage]);
      setNewMessage("");

      socketService.emit("send-message", {
        receiver: selectedConversation.otherUser._id,
        message: sentMessage,
      });

      fetchConversations();
    } catch (error) {
      console.error("Failed to send message:", error);
      alert("Failed to send message");
    } finally {
      setIsSending(false);
    }
  };

  const handleTyping = () => {
    if (selectedConversation) {
      socketService.emit("typing", {
        userId: id,
        receiverId: selectedConversation.otherUser._id,
        isTyping: true,
      });

      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      typingTimeoutRef.current = setTimeout(() => {
        socketService.emit("typing", {
          userId: id,
          receiverId: selectedConversation.otherUser._id,
          isTyping: false,
        });
      }, 1000);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const isOnline = (userId) => onlineUsers.has(userId);
  const isTyping = (userId) => typingUsers.has(userId);

  return (
    <div className="h-screen bg-zinc-950 flex overflow-hidden">
      <ResponderSidebar />

      <div className="flex-1 ml-64 flex h-screen">
        {}
        <div className="w-80 bg-zinc-900 border-r border-zinc-800 flex flex-col h-full">
          <div className="p-4 border-b border-zinc-800">
            <h2 className="text-lg font-bold text-white mb-3">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-32">
                <Loader2 className="w-6 h-6 text-zinc-500 animate-spin" />
              </div>
            ) : (
              <>
                {}
                {conversations.length > 0 && (
                  <>
                    <div className="px-4 py-2 text-xs font-bold text-zinc-500 uppercase">
                      Recent Chats
                    </div>
                    {conversations.map((conv) => (
                      <div
                        key={conv.otherUser._id}
                        onClick={() => setSelectedConversation(conv)}
                        className={`p-4 border-b border-zinc-800 cursor-pointer transition-colors ${
                          selectedConversation?.otherUser._id ===
                          conv.otherUser._id
                            ? "bg-zinc-800"
                            : "hover:bg-zinc-800/50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <div className="w-12 h-12 rounded-full bg-zinc-700 flex items-center justify-center">
                              <User className="w-6 h-6 text-zinc-400" />
                            </div>
                            {isOnline(conv.otherUser._id) && (
                              <Circle className="absolute bottom-0 right-0 w-3 h-3 fill-green-500 text-green-500" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="font-semibold text-white truncate">
                                {conv.otherUser.name}
                              </h3>
                              {conv.lastMessage && (
                                <span className="text-xs text-zinc-500">
                                  {formatTime(conv.lastMessage.timestamp)}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-zinc-400 truncate">
                              {conv.lastMessage?.content || "No messages yet"}
                            </p>
                            {conv.unreadCount > 0 && (
                              <span className="inline-block mt-1 px-2 py-0.5 bg-emerald-500 text-white text-xs rounded-full">
                                {conv.unreadCount}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {}
                {allDispatchers.length > 0 && (
                  <>
                    <div className="px-4 py-2 text-xs font-bold text-zinc-500 uppercase">
                      All Dispatchers
                    </div>
                    {allDispatchers.map((dispatcher) => (
                      <div
                        key={dispatcher._id}
                        onClick={() =>
                          setSelectedConversation({
                            otherUser: dispatcher,
                            lastMessage: null,
                            unreadCount: 0,
                          })
                        }
                        className={`p-4 border-b border-zinc-800 cursor-pointer transition-colors ${
                          selectedConversation?.otherUser._id === dispatcher._id
                            ? "bg-zinc-800"
                            : "hover:bg-zinc-800/50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                              {dispatcher.name?.charAt(0) || "D"}
                            </div>
                            {isOnline(dispatcher._id) && (
                              <Circle className="absolute bottom-0 right-0 w-3 h-3 fill-green-500 text-green-500" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-white truncate">
                              {dispatcher.name}
                            </h3>
                            <p className="text-xs text-zinc-500">Dispatcher</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {conversations.length === 0 && allDispatchers.length === 0 && (
                  <div className="text-center text-zinc-500 mt-8 px-4">
                    No dispatchers available
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {}
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          {selectedConversation ? (
            <>
              {}
              <div className="bg-zinc-900 border-b border-zinc-800 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center">
                      <User className="w-5 h-5 text-zinc-400" />
                    </div>
                    {isOnline(selectedConversation.otherUser._id) && (
                      <Circle className="absolute bottom-0 right-0 w-3 h-3 fill-green-500 text-green-500" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">
                      {selectedConversation.otherUser.name}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {isOnline(selectedConversation.otherUser._id)
                        ? "Online"
                        : "Offline"}
                    </p>
                  </div>
                </div>
                <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5 text-zinc-400" />
                </button>
              </div>

              {}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => {
                  const isSent = message.sender._id === id;
                  return (
                    <div
                      key={message._id}
                      className={`flex ${
                        isSent ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                          isSent
                            ? "bg-emerald-600 text-white"
                            : "bg-zinc-800 text-zinc-200"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p
                          className={`text-xs mt-1 ${
                            isSent ? "text-emerald-200" : "text-zinc-500"
                          }`}
                        >
                          {formatTime(message.timestamp)}
                        </p>
                      </div>
                    </div>
                  );
                })}
                {isTyping(selectedConversation.otherUser._id) && (
                  <div className="flex justify-start">
                    <div className="bg-zinc-800 rounded-2xl px-4 py-2">
                      <div className="flex gap-1">
                        <span
                          className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        ></span>
                        <span
                          className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        ></span>
                        <span
                          className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        ></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {}
              <form
                onSubmit={handleSendMessage}
                className="bg-zinc-900 border-t border-zinc-800 p-4"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => {
                      setNewMessage(e.target.value);
                      handleTyping();
                    }}
                    placeholder="Type a message..."
                    className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500"
                    disabled={isSending}
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim() || isSending}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    {isSending ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-zinc-500">
              <div className="text-center">
                <User className="w-16 h-16 mx-auto mb-4 text-zinc-700" />
                <p>Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
