
import React, { useState, useEffect, useCallback } from 'react';
import { WindowState, AppType, UserProfile } from './types';
import Window from './components/Window';
import StartMenu from './components/StartMenu';
import QuickSettings from './components/QuickSettings';
import AndroidLink from './components/AndroidLink';
import Copilot from './components/Copilot';
import Browser from './components/Browser';
import Files from './components/Files';
import Settings from './components/Settings';
import Notepad from './components/Notepad';
import Store from './components/Store';
import Calculator from './components/Calculator';
import Calendar from './components/Calendar';
import Weather from './components/Weather';
import Photos from './components/Photos';
import Music from './components/Music';
import Terminal from './components/Terminal';
import Paint from './components/Paint';
import TaskManager from './components/TaskManager';
import Logo from './components/Logo';

const WALLPAPERS = [
  'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2071&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1506318137071-a8e063b4b477?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=2013&auto=format&fit=crop'
];

const INITIAL_WINDOWS: WindowState[] = [
  { id: 'android-link', title: 'Android', icon: '📱', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, component: AppType.ANDROID_LINK },
  { id: 'copilot', title: 'Lunar AI', icon: '✦', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 11, component: AppType.CO_PILOT },
  { id: 'browser', title: 'Web', icon: '🌐', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 12, component: AppType.BROWSER },
  { id: 'files', title: 'Files', icon: '📁', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 13, component: AppType.FILES },
  { id: 'notepad', title: 'Notes', icon: '📝', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 14, component: AppType.NOTEPAD },
  { id: 'terminal', title: 'Shell', icon: '💻', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 15, component: AppType.TERMINAL },
  { id: 'paint', title: 'Draw', icon: '🎨', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 16, component: AppType.PAINT },
  { id: 'task-manager', title: 'Sys', icon: '📊', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 17, component: AppType.TASK_MANAGER },
  { id: 'calculator', title: 'Math', icon: '🧮', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 18, component: AppType.CALCULATOR },
  { id: 'calendar', title: 'Events', icon: '📅', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 19, component: AppType.CALENDAR },
  { id: 'weather', title: 'Sky', icon: '☁️', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 20, component: AppType.WEATHER },
  { id: 'photos', title: 'Gallery', icon: '🖼️', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 21, component: AppType.PHOTOS },
  { id: 'music', title: 'Audio', icon: '🎵', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 22, component: AppType.MUSIC },
  { id: 'store', title: 'Store', icon: '🛍️', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 23, component: AppType.STORE },
  { id: 'settings', title: 'Prefs', icon: '⚙️', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 24, component: AppType.SETTINGS },
];

const App: React.FC = () => {
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isQuickSettingsOpen, setIsQuickSettingsOpen] = useState(false);
  const [time, setTime] = useState(new Date());
  const [maxZIndex, setMaxZIndex] = useState(100);
  const [isBooting, setIsBooting] = useState(true);
  const [wallpaper, setWallpaper] = useState(WALLPAPERS[0]);
  
  const [user, setUser] = useState<UserProfile>({
    name: 'Explorer',
    email: 'local@lunar',
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=lunar',
    isGoogleConnected: false
  });

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const bootTimer = setTimeout(() => setIsBooting(false), 1800);
    return () => {
      clearInterval(timer);
      clearTimeout(bootTimer);
    };
  }, []);

  const openApp = useCallback((id: string) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isOpen: true, isMinimized: false, zIndex: maxZIndex + 1 };
      }
      return w;
    }));
    setMaxZIndex(prev => prev + 1);
    setActiveWindowId(id);
    setIsStartOpen(false);
    setIsQuickSettingsOpen(false);
  }, [maxZIndex]);

  const closeWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: false } : w));
    if (activeWindowId === id) setActiveWindowId(null);
  }, [activeWindowId]);

  const minimizeWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
    setActiveWindowId(null);
  }, []);

  const toggleMaximize = useCallback((id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
  }, []);

  const focusWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: maxZIndex + 1 } : w));
    setMaxZIndex(prev => prev + 1);
    setActiveWindowId(id);
  }, [maxZIndex]);

  const renderAppComponent = (type: AppType) => {
    switch (type) {
      case AppType.ANDROID_LINK: return <AndroidLink />;
      case AppType.CO_PILOT: return <Copilot />;
      case AppType.BROWSER: return <Browser isGoogleConnected={user.isGoogleConnected} />;
      case AppType.FILES: return <Files isGoogleConnected={user.isGoogleConnected} />;
      case AppType.NOTEPAD: return <Notepad />;
      case AppType.TERMINAL: return <Terminal />;
      case AppType.PAINT: return <Paint />;
      case AppType.TASK_MANAGER: return <TaskManager />;
      case AppType.CALCULATOR: return <Calculator />;
      case AppType.CALENDAR: return <Calendar />;
      case AppType.WEATHER: return <Weather />;
      case AppType.PHOTOS: return <Photos />;
      case AppType.MUSIC: return <Music />;
      case AppType.STORE: return <Store onInstall={(id) => openApp(id)} />;
      case AppType.SETTINGS: return (
        <Settings 
          user={user} 
          onConnectGoogle={() => setUser(u => ({...u, isGoogleConnected: true, name: 'Alex Doe'}))} 
          onDisconnectGoogle={() => setUser(u => ({...u, isGoogleConnected: false, name: 'Explorer'}))}
          currentWallpaper={wallpaper}
          onWallpaperChange={setWallpaper}
          wallpapers={WALLPAPERS}
        />
      );
      default: return null;
    }
  };

  if (isBooting) {
    return (
      <div className="w-screen h-screen bg-[#050505] flex flex-col items-center justify-center gap-6">
        <Logo size={80} color="white" className="animate-pulse" />
        <div className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-white/40 w-1/3 animate-[loading_2s_ease-in-out_infinite]"></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(300%); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden bg-cover bg-center transition-all duration-700 ease-out"
      style={{ backgroundImage: `url('${wallpaper}')` }}
      onClick={() => {
        setIsStartOpen(false);
        setIsQuickSettingsOpen(false);
      }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

      {/* Clock Display - Large Centered */}
      <div className="absolute top-[12%] left-1/2 -translate-x-1/2 flex flex-col items-center select-none pointer-events-none opacity-20 hover:opacity-100 transition-opacity duration-1000">
        <span className="text-8xl font-light tracking-tighter">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
        </span>
        <span className="text-xs uppercase tracking-[0.8em] font-light mt-4">
          {time.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </span>
      </div>

      {/* Desktop App Icons */}
      <div className="absolute top-10 left-10 flex flex-col gap-6 z-0">
        {INITIAL_WINDOWS.slice(0, 8).map(app => (
          <div 
            key={app.id} 
            className="group flex flex-col items-center gap-1 cursor-pointer w-20"
            onDoubleClick={() => openApp(app.id)}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300 shadow-xl group-active:scale-95">
              {app.icon}
            </div>
            <span className="text-[10px] uppercase tracking-wider font-light opacity-60 group-hover:opacity-100 transition-opacity text-center px-1 truncate w-full drop-shadow-md">
              {app.title}
            </span>
          </div>
        ))}
      </div>

      {/* Active Windows */}
      {windows.map(w => w.isOpen && !w.isMinimized && (
        <Window 
          key={w.id} id={w.id} title={w.title} icon={w.icon} zIndex={w.zIndex} isMaximized={w.isMaximized}
          onClose={closeWindow} onMinimize={minimizeWindow} onMaximize={toggleMaximize} onFocus={focusWindow}
        >
          {renderAppComponent(w.component)}
        </Window>
      ))}

      {/* Overlays */}
      <StartMenu isOpen={isStartOpen} onAppClick={openApp} user={user} />
      <QuickSettings isOpen={isQuickSettingsOpen} onClose={() => setIsQuickSettingsOpen(false)} />

      {/* Full-Width Taskbar */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-12 bg-[#0a0a0acc] backdrop-blur-3xl border-t border-white/5 flex items-center px-4 z-[10000]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Side: System Icons */}
        <div className="flex items-center gap-1 mr-auto">
          <button className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/5 transition-colors group">
            <span className="text-lg opacity-60 group-hover:opacity-100">🔍</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/5 transition-colors group">
            <span className="text-lg opacity-60 group-hover:opacity-100">▢▢</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/5 transition-colors group">
            <span className="text-lg opacity-60 group-hover:opacity-100">🗂️</span>
          </button>
        </div>

        {/* Center: App Icons + Start */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1">
          <button 
            className={`w-10 h-10 rounded-md flex items-center justify-center transition-all duration-300 ${isStartOpen ? 'bg-white/10' : 'hover:bg-white/5'}`}
            onClick={(e) => { 
              e.stopPropagation(); 
              setIsStartOpen(!isStartOpen); 
              setIsQuickSettingsOpen(false);
            }}
          >
            <Logo size={24} color="white" />
          </button>

          {windows.filter(w => w.isOpen || w.isMinimized).map(w => (
            <button 
              key={w.id}
              onClick={() => {
                if (activeWindowId === w.id && !w.isMinimized) minimizeWindow(w.id);
                else {
                  setWindows(prev => prev.map(win => win.id === w.id ? { ...win, isMinimized: false } : win));
                  focusWindow(w.id);
                }
              }}
              className={`relative w-10 h-10 rounded-md flex items-center justify-center transition-all duration-300 hover:bg-white/5 group ${activeWindowId === w.id ? 'bg-white/10' : ''}`}
            >
              <span className="text-xl opacity-80 group-hover:opacity-100 transition-opacity">{w.icon}</span>
              <div className={`absolute bottom-1 w-1.5 h-1.5 rounded-full bg-white transition-all duration-500 ${activeWindowId === w.id ? 'scale-100' : (w.isOpen ? 'scale-75 opacity-40' : 'scale-0')}`} />
            </button>
          ))}
        </div>

        {/* Right Side: System Tray */}
        <div 
          className="flex items-center gap-1 ml-auto p-1 rounded-md hover:bg-white/5 transition-all cursor-pointer group"
          onClick={(e) => {
            e.stopPropagation();
            setIsQuickSettingsOpen(!isQuickSettingsOpen);
            setIsStartOpen(false);
          }}
        >
          <div className="flex items-center gap-3 px-2 py-1 opacity-60 group-hover:opacity-100 transition-all text-[11px] font-medium">
            <span className="flex items-center gap-1">
              <span>📶</span>
              <span className="hidden lg:inline">5G</span>
            </span>
            <span>🔊</span>
            <span className="flex items-center gap-1">
              <span>🔋</span>
              <span className="hidden lg:inline">92%</span>
            </span>
          </div>
          <div className="flex flex-col items-end px-2 border-l border-white/10 text-[10px] leading-tight opacity-60 group-hover:opacity-100">
            <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
            <span>{time.toLocaleDateString([], { month: 'numeric', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="w-1 h-10 flex items-center ml-1">
            <div className="w-full h-1/2 border-r border-white/20"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
