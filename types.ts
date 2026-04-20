export interface Device {
  id: string;
  name: string;
  district: string;
  lastSync: string;
  status: 'Online' | 'Offline' | 'Low Signal';
  battery: number;
  type: string;
}

export interface District {
  id: string;
  name: string;
  totalUnits: number;
  activeUnits: number;
  offlineUnits: number;
  uptime: number;
  status: 'LIVE' | 'CHECK' | 'MAINT';
}

export interface PointRecord {
  id: string;
  type: 'Survey' | 'Input' | 'Stakeout';
  coordinates: string;
  timestamp: string;
  note: string;
}
