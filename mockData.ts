import { Device, District, PointRecord } from './types';

// Helper for random data generation
const getRandomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// --- Districts ---
export const districts: District[] = [
  { id: 'ND-001', name: 'North District', totalUnits: 0, activeUnits: 0, offlineUnits: 0, uptime: 97, status: 'LIVE' },
  { id: 'SD-042', name: 'South District', totalUnits: 0, activeUnits: 0, offlineUnits: 0, uptime: 95, status: 'LIVE' },
  { id: 'EZ-105', name: 'East Zone', totalUnits: 0, activeUnits: 0, offlineUnits: 0, uptime: 85, status: 'CHECK' },
  { id: 'WD-088', name: 'West District', totalUnits: 0, activeUnits: 0, offlineUnits: 0, uptime: 100, status: 'LIVE' },
  { id: 'CH-001', name: 'Central Hub', totalUnits: 0, activeUnits: 0, offlineUnits: 0, uptime: 99, status: 'LIVE' },
  { id: 'CR-055', name: 'Coastal Region', totalUnits: 0, activeUnits: 0, offlineUnits: 0, uptime: 78, status: 'MAINT' },
  { id: 'HS-092', name: 'Hill Sector', totalUnits: 0, activeUnits: 0, offlineUnits: 0, uptime: 98, status: 'LIVE' },
  { id: 'MD-110', name: 'Metro Division', totalUnits: 0, activeUnits: 0, offlineUnits: 0, uptime: 96, status: 'LIVE' },
];

// --- Generate Devices ---
const deviceTypes = ['Tablet', 'Mobile', 'Sensor', 'Base Station'];
const deviceNames = ['Galaxy Tab Active3', 'Pixel Rugged 5', 'Samsung XCover Pro', 'Field Unit Alpha', 'Field Unit Beta', 'Leica Controller', 'Trimble TSC7'];
const statuses: ('Online' | 'Offline' | 'Low Signal')[] = ['Online', 'Online', 'Online', 'Online', 'Offline', 'Low Signal']; // Weighted towards Online

const generateDevices = (count: number): Device[] => {
  const devs: Device[] = [];
  for (let i = 0; i < count; i++) {
    const district = getRandomItem(districts);
    const status = getRandomItem(statuses);
    
    // Update district stats locally during generation
    district.totalUnits++;
    if (status === 'Online' || status === 'Low Signal') district.activeUnits++;
    else district.offlineUnits++;

    devs.push({
      id: `PTS-${getRandomInt(1000, 9999)}-${String.fromCharCode(65+getRandomInt(0,25))}${String.fromCharCode(65+getRandomInt(0,25))}-${getRandomInt(10, 99)}`,
      name: getRandomItem(deviceNames),
      district: district.name,
      lastSync: status === 'Online' ? 'Just now' : `${getRandomInt(2, 59)} mins ago`,
      status: status,
      battery: getRandomInt(5, 100),
      type: getRandomItem(deviceTypes)
    });
  }
  return devs;
};

export const devices = generateDevices(158); // Generate 158 devices

// --- Generate Point Database ---
const pointTypes: ('Survey' | 'Input' | 'Stakeout')[] = ['Survey', 'Input', 'Stakeout'];
const notes = ['Bdy Corner', 'Wall Start', 'CL Road', 'Tree', 'MH Cover', 'Elec Pole', 'Fence Line', 'Building Corner', 'Gate Post', 'Water Valve', 'BM 102', 'TBM 05'];

const generatePoints = (count: number): PointRecord[] => {
  const pts: PointRecord[] = [];
  const baseLat = 286100;
  const baseLon = 772000;
  
  for (let i = 0; i < count; i++) {
    pts.push({
      id: `P-${1000 + i}`,
      type: getRandomItem(pointTypes),
      coordinates: `${(baseLat + getRandomInt(0, 500) * 0.1).toFixed(2)}, ${(baseLon + getRandomInt(0, 500) * 0.1).toFixed(2)}, ${getRandomInt(200, 250)}.5`,
      timestamp: `2026-01-28 ${String(getRandomInt(8, 18)).padStart(2, '0')}:${String(getRandomInt(0, 59)).padStart(2, '0')}:${String(getRandomInt(0, 59)).padStart(2, '0')}`,
      note: getRandomItem(notes)
    });
  }
  return pts.reverse(); // Newest first
};

export const pointDatabase = generatePoints(450); // Generate 450 records