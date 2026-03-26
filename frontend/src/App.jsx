import React, { useEffect, useState } from 'react';
import OlympicTopUsers from './components/OlympicTopUsers';

const API_URL = 'https://topstudents.pythonanywhere.com/';

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    let intervalId;

    const loadData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Network response was not ok');
        const result = await response.json();

        if (isMounted) {
          setData(result);
          setLoading(false);
        }
      } catch (error) {
        console.error('Ma\'lumot olishda xatolik:', error);
      }
    };

    // Birinchi marta ma'lumotni yuklash
    loadData();

    // Har 5 soniyada ma'lumotni yangilab turish (polling)
    intervalId = setInterval(loadData, 5000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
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
