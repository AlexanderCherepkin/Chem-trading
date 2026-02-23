export interface TradingPlatform {
    id: string;
    city: string;
    country: string;
    lat: number;
    lng: number;
    timezone: string;
    type: 'hub' | 'office' | 'platform';
    commodities: string[];
    volume: number; // 0-100
    weather: {
        temp: number;
        condition: 'sunny' | 'cloudy' | 'rainy' | 'windy';
    };
    metrics: {
        latency: string;
        compliance: string;
        throughput: string;
        assets: string[];
    };
    linkedin?: string;
}

export const PLATFORMS: TradingPlatform[] = [
    {
        id: 'moscow',
        city: 'Moscow',
        country: 'Russia',
        lat: 55.7558,
        lng: 37.6173,
        timezone: 'Europe/Moscow',
        type: 'hub',
        commodities: ['diesel', 'gasoline', 'jet_a1'],
        volume: 95,
        weather: { temp: -5, condition: 'cloudy' },
        metrics: {
            latency: '12ms',
            compliance: '99.8%',
            throughput: '1.2M bbd',
            assets: []
        }
    },
    {
        id: 'bishkek',
        city: 'Bishkek',
        country: 'Kyrgyzstan',
        lat: 42.8746,
        lng: 74.5698,
        timezone: 'Asia/Bishkek',
        type: 'office',
        commodities: ['lpg', 'refined'],
        volume: 70,
        weather: { temp: 12, condition: 'sunny' },
        metrics: {
            latency: '24ms',
            compliance: '98.5%',
            throughput: '450k bbd',
            assets: []
        }
    },
    {
        id: 'rotterdam',
        city: 'Rotterdam',
        country: 'Netherlands',
        lat: 51.9225,
        lng: 4.47917,
        timezone: 'Europe/Amsterdam',
        type: 'hub',
        commodities: ['crude', 'biofuels'],
        volume: 88,
        weather: { temp: 10, condition: 'rainy' },
        metrics: {
            latency: '8ms',
            compliance: '100%',
            throughput: '2.4M bbd',
            assets: []
        }
    },
    {
        id: 'singapore',
        city: 'Singapore',
        country: 'Singapore',
        lat: 1.3521,
        lng: 103.8198,
        timezone: 'Asia/Singapore',
        type: 'hub',
        commodities: ['marine', 'lpg'],
        volume: 92,
        weather: { temp: 30, condition: 'cloudy' },
        metrics: {
            latency: '15ms',
            compliance: '99.9%',
            throughput: '3.1M bbd',
            assets: []
        }
    },
    {
        id: 'houston',
        city: 'Houston',
        country: 'USA',
        lat: 29.7604,
        lng: -95.3698,
        timezone: 'America/Chicago',
        type: 'hub',
        commodities: ['lng', 'lpg'],
        volume: 85,
        weather: { temp: 24, condition: 'sunny' },
        metrics: {
            latency: '32ms',
            compliance: '99.5%',
            throughput: '1.8M bbd',
            assets: []
        }
    },
    {
        id: 'dubai',
        city: 'Dubai',
        country: 'UAE',
        lat: 25.2048,
        lng: 55.2708,
        timezone: 'Asia/Dubai',
        type: 'hub',
        commodities: ['petrochem', 'base_oils'],
        volume: 80,
        weather: { temp: 35, condition: 'sunny' },
        metrics: {
            latency: '18ms',
            compliance: '99.0%',
            throughput: '900k bbd',
            assets: []
        }
    },
    {
        id: 'shanghai',
        city: 'Shanghai',
        country: 'China',
        lat: 31.2304,
        lng: 121.4737,
        timezone: 'Asia/Shanghai',
        type: 'platform',
        commodities: ['polymers', 'solvents'],
        volume: 75,
        weather: { temp: 18, condition: 'windy' },
        metrics: {
            latency: '28ms',
            compliance: '97.8%',
            throughput: '2.1M bbd',
            assets: []
        }
    },
    {
        id: 'saopaulo',
        city: 'Sao Paulo',
        country: 'Brazil',
        lat: -23.5505,
        lng: -46.6333,
        timezone: 'America/Sao_Paulo',
        type: 'platform',
        commodities: ['ethanol', 'chemicals'],
        volume: 65,
        weather: { temp: 26, condition: 'sunny' },
        metrics: {
            latency: '45ms',
            compliance: '98.2%',
            throughput: '600k bbd',
            assets: []
        }
    }
];

export const ROUTES = [
    { start: 'moscow', end: 'bishkek', color: '#39FF14' },
    { start: 'rotterdam', end: 'moscow', color: '#39FF14' },
    { start: 'dubai', end: 'singapore', color: '#39FF14' },
    { start: 'houston', end: 'rotterdam', color: '#39FF14' },
    { start: 'singapore', end: 'shanghai', color: '#39FF14' },
    { start: 'saopaulo', end: 'rotterdam', color: '#39FF14' },
    { start: 'houston', end: 'singapore', color: '#39FF14' },
    { start: 'dubai', end: 'rotterdam', color: '#39FF14' },
    { start: 'shanghai', end: 'houston', color: '#39FF14' },
    { start: 'singapore', end: 'moscow', color: '#39FF14' },
    { start: 'rotterdam', end: 'dubai', color: '#39FF14' },
    { start: 'moscow', end: 'shanghai', color: '#39FF14' }
];
