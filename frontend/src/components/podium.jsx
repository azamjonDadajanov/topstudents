import React, { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const AnimatedScore = ({ score }) => {
  const spring = useSpring(score, { stiffness: 50, damping: 20 });
  const displayScore = useTransform(spring, (current) => Math.round(current).toLocaleString());

  useEffect(() => {
    spring.set(score);
  }, [score, spring]);

  return <motion.span>{displayScore}</motion.span>;
};

const MEDIA_BASE_URL = 'https://topstudents.pythonanywhere.com';

const getRankDetails = (rank) => {
  const styles = {
    1: {
      gradient: 'from-yellow-400 via-yellow-600 to-orange-700',
      shadow: 'shadow-yellow-500/40',
      ring: 'ring-yellow-400',
      height: 'h-[380px]',
      icon: '👑'
    },
    2: {
      gradient: 'from-slate-300 via-slate-500 to-slate-700',
      shadow: 'shadow-slate-400/30',
      ring: 'ring-slate-300',
      height: 'h-[320px]',
      icon: '🥈'
    },
    3: {
      gradient: 'from-orange-400 via-orange-600 to-red-800',
      shadow: 'shadow-orange-500/30',
      ring: 'ring-orange-400',
      height: 'h-[280px]',
      icon: '🥉'
    },
    4: {
      gradient: 'from-blue-500 via-blue-700 to-indigo-900',
      shadow: 'shadow-blue-500/20',
      ring: 'ring-blue-400',
      height: 'h-[240px]',
      icon: '🏅'
    },
    5: {
      gradient: 'from-emerald-400 via-emerald-600 to-teal-900',
      shadow: 'shadow-emerald-500/20',
      ring: 'ring-emerald-400',
      height: 'h-[200px]',
      icon: '🏅'
    }
  };
  return styles[rank] || styles[5];
};

const PodiumCard = ({ user, rank }) => {
  const details = getRankDetails(rank);

  return (
    <div className={`flex flex-col items-center justify-end ${details.height} w-40 group relative`}>
      
      {/* Foydalanuvchi qismi */}
      <div className="flex flex-col items-center mb-4 z-10 transition-transform duration-500 group-hover:-translate-y-4">
        <div className="relative">
          <div className={`absolute -top-6 left-1/2 -translate-x-1/2 text-2xl animate-bounce`}>
            {details.icon}
          </div>
          {/* Avatar */}
          <div className={`w-16 h-16 rounded-full border-2 p-1 ${details.ring} ${details.shadow} shadow-lg overflow-hidden bg-slate-800`}>
            <img 
              src={user.image ? `${MEDIA_BASE_URL}${user.image}` : `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
              alt={user.name}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
        
        <div className="mt-3 text-center">
          <h3 className="text-white font-bold text-sm tracking-wide truncate w-32">{user.name}</h3>
          <div className="mt-1 px-3 py-0.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-cyan-400 font-mono text-xs font-bold">
              <AnimatedScore score={user.score || 0} />
            </span>
          </div>
        </div>
      </div>

      {/* Podyum Ustuni */}
      <div className={`relative w-full rounded-t-3xl bg-gradient-to-b ${details.gradient} ${details.shadow} shadow-2xl transition-all duration-500 group-hover:brightness-110 overflow-hidden flex items-center justify-center border-t border-white/20`}
           style={{ height: '60%' }}>
        
        {/* Shisha effekti va naqsh */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        
        {/* Raqam */}
        <span className="text-6xl font-black text-white/20 italic select-none">
          {rank}
        </span>

        {/* Glossy line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
      </div>
    </div>
  );
};

export default PodiumCard;
