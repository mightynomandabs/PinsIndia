import { useEffect, useState } from 'react';

interface CelebrationAnimationProps {
  message: string;
  type: 'achievement' | 'milestone' | 'success';
  onComplete: () => void;
}

export const CelebrationAnimation = ({ 
  message, 
  type, 
  onComplete 
}: CelebrationAnimationProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; vx: number; vy: number }>>([]);

  useEffect(() => {
    setIsVisible(true);
    
    // Generate particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 4
    }));
    setParticles(newParticles);

    // Auto-hide after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const getIcon = () => {
    switch (type) {
      case 'achievement':
        return '🏆';
      case 'milestone':
        return '🎉';
      case 'success':
        return '✅';
      default:
        return '🎊';
    }
  };

  const getColor = () => {
    switch (type) {
      case 'achievement':
        return 'text-yellow-500';
      case 'milestone':
        return 'text-red-500';
      case 'success':
        return 'text-green-500';
      default:
        return 'text-blue-500';
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 ${
      isVisible ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
      
      {/* Main Content */}
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl p-8 text-center max-w-sm mx-4 animate-bounce">
        {/* Icon */}
        <div className="text-6xl mb-4 animate-pulse">
          {getIcon()}
        </div>
        
        {/* Message */}
        <h3 className={`text-xl font-bold mb-2 ${getColor()}`}>
          Congratulations!
        </h3>
        <p className="text-foreground text-sm">
          {message}
        </p>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-1 mt-4">
          <div className="bg-gradient-to-r from-red-500 to-red-600 h-1 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-ping"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.id * 0.1}s`
            }}
          />
        ))}
      </div>

      {/* Confetti */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 50 }, (_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `fall ${2 + Math.random() * 2}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}; 