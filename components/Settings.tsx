
import React from 'react';
import { UserProfile } from '../types';

interface SettingsProps {
  user: UserProfile;
  onConnectGoogle: () => void;
  onDisconnectGoogle: () => void;
  currentWallpaper: string;
  onWallpaperChange: (url: string) => void;
  wallpapers: string[];
}

const Settings: React.FC<SettingsProps> = ({ 
  user, onConnectGoogle, onDisconnectGoogle, currentWallpaper, onWallpaperChange, wallpapers 
}) => {
  const [activeTab, setActiveTab] = React.useState('Appearance');

  const tabs = ['General', 'Connectivity', 'Appearance', 'Privacy', 'Account'];

  return (
    <div className="flex h-full bg-[#050505] text-white font-light">
      {/* Sidebar */}
      <div className="w-72 border-r border-white/5 p-10 flex flex-col justify-between">
        <div className="space-y-12">
          <div className="flex items-center gap-5">
            <img src={user.avatar} className="w-12 h-12 rounded-2xl border border-white/10 shadow-lg" alt="Profile" />
            <div className="overflow-hidden">
              <p className="text-sm tracking-tight truncate">{user.name}</p>
              <p className="text-[9px] opacity-30 truncate uppercase tracking-widest">{user.email}</p>
            </div>
          </div>
          
          <nav className="flex flex-col gap-6 text-[10px] uppercase tracking-[0.2em] opacity-30">
            {tabs.map(item => (
              <button 
                key={item} 
                onClick={() => setActiveTab(item)}
                className={`text-left hover:opacity-100 transition-opacity ${activeTab === item ? 'opacity-100 text-white font-medium' : ''}`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="text-[8px] opacity-10 uppercase tracking-widest">
          Lunar Build 24H2.2
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-20 max-w-4xl overflow-y-auto">
        <header className="mb-16">
          <h1 className="text-4xl font-light tracking-tight mb-2">{activeTab}</h1>
          <p className="text-sm opacity-30 font-light">
            {activeTab === 'Appearance' ? 'Customize your desktop environment and visual styling.' : 
             activeTab === 'Account' ? 'Manage your Lunar identity and linked cloud services.' :
             'Manage system configurations.'}
          </p>
        </header>

        {activeTab === 'Account' ? (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <section className="space-y-8">
              <h2 className="text-[10px] uppercase tracking-[0.4em] opacity-20">Identity Management</h2>
              
              <div className="p-8 glass rounded-[32px] border border-white/5 flex items-center justify-between group">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-3xl overflow-hidden border border-white/10">
                    <img src={user.avatar} className="w-full h-full object-cover" alt="User Profile" />
                  </div>
                  <div>
                    <h3 className="text-xl font-light tracking-tight">{user.name}</h3>
                    <p className="text-xs opacity-30 mt-1">{user.email}</p>
                  </div>
                </div>
                <button className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-[9px] uppercase tracking-widest transition-all">
                  Edit Profile
                </button>
              </div>

              <div className="flex items-center justify-between p-8 glass rounded-[32px] border border-white/5 hover:border-white/10 transition-colors group">
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl transition-all ${user.isGoogleConnected ? 'bg-blue-500/20 text-blue-400' : 'bg-white/5 opacity-50'}`}>
                    {user.isGoogleConnected ? '✓' : 'G'}
                  </div>
                  <div>
                    <p className="text-base font-light tracking-tight">Google Account</p>
                    <p className="text-xs opacity-30 mt-1">
                      {user.isGoogleConnected 
                        ? 'Linked to Google Cloud. Syncing preferences and notifications.' 
                        : 'Link your account to enable Android mirroring and cloud sync.'}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={user.isGoogleConnected ? onDisconnectGoogle : onConnectGoogle}
                  className={`px-8 py-3 rounded-2xl text-[10px] uppercase tracking-widest transition-all ${user.isGoogleConnected ? 'bg-white/5 hover:bg-red-500/10 hover:text-red-400' : 'bg-white text-black font-semibold hover:bg-white/80'}`}
                >
                  {user.isGoogleConnected ? 'Unlink Account' : 'Connect Google'}
                </button>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-[10px] uppercase tracking-[0.4em] opacity-20">Device Sync</h2>
              <div className="p-6 glass rounded-3xl border border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <span className="text-2xl">📱</span>
                  <div>
                    <p className="text-sm opacity-80">Android Device Bridge</p>
                    <p className="text-[10px] opacity-20 uppercase tracking-widest mt-0.5">
                      {user.isGoogleConnected ? 'Linked • Sync Active' : 'Waiting for connection'}
                    </p>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${user.isGoogleConnected ? 'bg-green-500' : 'bg-white/10'} animate-pulse`}></div>
              </div>
            </section>
          </div>
        ) : activeTab === 'Connectivity' ? (
          <div className="space-y-16">
            <section className="space-y-8">
              <h2 className="text-[10px] uppercase tracking-[0.4em] opacity-20">Wireless Networks</h2>
              <div className="p-8 glass rounded-[32px] border border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-6">
                  <span className="text-3xl opacity-40">📶</span>
                  <div>
                    <p className="text-base font-light">Lunar_5G_Enterprise</p>
                    <p className="text-xs opacity-30 mt-1">Status: Connected • 866 Mbps</p>
                  </div>
                </div>
                <button className="px-6 py-2 bg-white/5 rounded-xl text-[9px] uppercase tracking-widest opacity-40">Disconnect</button>
              </div>
            </section>
          </div>
        ) : activeTab === 'Appearance' ? (
          <div className="space-y-16">
            <section className="space-y-8">
              <h2 className="text-[10px] uppercase tracking-[0.4em] opacity-20">Wallpaper</h2>
              <div className="grid grid-cols-2 gap-4">
                {wallpapers.map((wp, i) => (
                  <div 
                    key={i} 
                    onClick={() => onWallpaperChange(wp)}
                    className={`aspect-video rounded-2xl cursor-pointer overflow-hidden border-2 transition-all ${currentWallpaper === wp ? 'border-white' : 'border-transparent opacity-50 hover:opacity-80'}`}
                  >
                    <img src={wp} className="w-full h-full object-cover" alt={`WP ${i}`} />
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="flex items-center justify-center h-48 opacity-20 text-[10px] uppercase tracking-[0.4em]">
            Module Pending Implementation
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
