
export interface WindowState {
  id: string;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  component: AppType;
}

export interface Notification {
  id: string;
  app: string;
  title: string;
  content: string;
  time: string;
}

export interface FileItem {
  name: string;
  type: 'file' | 'folder';
  size: string;
  date: string;
  icon: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  isGoogleConnected: boolean;
}

export enum AppType {
  ANDROID_LINK = 'android-link',
  CO_PILOT = 'copilot',
  BROWSER = 'browser',
  FILES = 'files',
  SETTINGS = 'settings',
  NOTEPAD = 'notepad',
  STORE = 'store',
  CALCULATOR = 'calculator',
  CALENDAR = 'calendar',
  WEATHER = 'weather',
  PHOTOS = 'photos',
  MUSIC = 'music',
  TERMINAL = 'terminal',
  PAINT = 'paint',
  TASK_MANAGER = 'task-manager'
}
