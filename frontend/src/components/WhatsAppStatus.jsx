import { useState, useEffect } from 'react';
import { MessageCircle, Wifi, WifiOff, Users, BarChart3 } from 'lucide-react';

const WhatsAppStatus = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [stats, setStats] = useState({
    messagesReceived: 0,
    messagesReplied: 0,
    activeChats: 0
  });

  useEffect(() => {
    // Simulate WhatsApp connection status
    const timer = setTimeout(() => {
      setIsConnected(true);
      setStats({
        messagesReceived: 156,
        messagesReplied: 152,
        activeChats: 23
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <MessageCircle className="h-5 w-5 text-green-600 mr-2" />
          WhatsApp Bot Status
        </h3>
        <div className="flex items-center">
          {isConnected ? (
            <>
              <Wifi className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-sm text-green-600 font-medium">Connected</span>
            </>
          ) : (
            <>
              <WifiOff className="h-4 w-4 text-red-600 mr-1" />
              <span className="text-sm text-red-600 font-medium">Connecting...</span>
            </>
          )}
        </div>
      </div>

      {isConnected ? (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.messagesReceived}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Messages Received</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.messagesReplied}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Auto Replied</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{stats.activeChats}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Active Chats</div>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900 p-3 rounded-lg">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm text-green-700 dark:text-green-200">
                Bot is actively responding to health queries in Odia, Hindi & English
              </span>
            </div>
          </div>

          <div className="text-xs text-gray-500 dark:text-gray-400">
            Last message: 2 minutes ago • Response time: 1.2s
          </div>
        </div>
      ) : (
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-2"></div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Initializing WhatsApp connection...
          </div>
        </div>
      )}
    </div>
  );
};

export default WhatsAppStatus;