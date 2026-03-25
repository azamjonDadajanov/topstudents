import React, { useEffect, useState } from 'react';
import OlympicTopUsers from './components/OlympicTopUsers';

const API_URL = 'https://topstudents.pythonanywhere.com/';

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    let ws;
    let reconnectTimeout;

    const connectWebSocket = () => {
      const wsProtocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
      ws = new WebSocket(`${wsProtocol}://topstudents.pythonanywhere.com/ws/top-students/`);

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          if (message.type === 'top_students' && Array.isArray(message.students)) {
            if (isMounted) {
              setData(message.students);
              setLoading(false);
            }
          }
        } catch (error) {
          console.error("WebSocket xabarini o'qishda xatolik:", error);
        }
      };

      ws.onclose = (event) => {
        console.log('WebSocket uzildi. Qayta ulanishga harakat qilinmoqda...', event.reason);
        if (isMounted) {
          reconnectTimeout = setTimeout(connectWebSocket, 3000);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket xatoligi:', error);
        ws.close();
      };
    };

    const loadInitialData = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (isMounted) {
          setData(result);
        }
      } catch (error) {
        console.error('Top studentlarni olishda xatolik:', error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadInitialData();
    connectWebSocket();

    return () => {
      isMounted = false;
      clearTimeout(reconnectTimeout);
      if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
        ws.close();
      }
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-2xl font-bold text-gray-600">
        Yuklanmoqda...
      </div>
    );
  }

  return <OlympicTopUsers users={data} />;
};

export default App;
