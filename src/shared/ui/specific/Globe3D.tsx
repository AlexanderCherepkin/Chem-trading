import { useEffect, useState, useRef, useMemo } from 'react';
import Globe from 'react-globe.gl';

// --- DATA: SUPPLY CITIES & CAPITALS ---
const CITIES = [
    // --- MAJOR TRADING HUBS (Supply/Port Cities) ---
    { name: 'Rotterdam', lat: 51.9225, lng: 4.47917, type: 'hub', population: 2.5 },
    { name: 'Singapore', lat: 1.3521, lng: 103.8198, type: 'hub', population: 5.7 },
    { name: 'Houston', lat: 29.7604, lng: -95.3698, type: 'hub', population: 2.3 },
    { name: 'Dubai', lat: 25.2048, lng: 55.2708, type: 'hub', population: 3.1 },
    { name: 'Shanghai', lat: 31.2304, lng: 121.4737, type: 'hub', population: 24.0 },
    { name: 'Tokyo', lat: 35.6762, lng: 139.6503, type: 'hub', population: 37.0 },
    { name: 'Mumbai', lat: 19.076, lng: 72.8777, type: 'hub', population: 20.0 },
    { name: 'Santos (Sao Paulo)', lat: -23.9618, lng: -46.3322, type: 'hub', population: 0.5 },
    { name: 'Hamburg', lat: 53.5511, lng: 9.9937, type: 'hub', population: 1.8 },
    { name: 'Antwerp', lat: 51.2194, lng: 4.4025, type: 'hub', population: 0.5 },
    { name: 'New York', lat: 40.7128, lng: -74.006, type: 'hub', population: 8.4 },
    { name: 'Algeciras', lat: 36.1408, lng: -5.4562, type: 'hub', population: 0.1 },
    { name: 'Qingdao', lat: 36.0671, lng: 120.3826, type: 'hub', population: 9.0 },
    { name: 'Busan', lat: 35.1796, lng: 129.0756, type: 'hub', population: 3.4 },

    // --- CAPITALS (Political/Financial Centers) ---
    { name: 'London', lat: 51.5074, lng: -0.1278, type: 'capital', population: 9.0 },
    { name: 'Washington D.C.', lat: 38.9072, lng: -77.0369, type: 'capital', population: 0.7 },
    { name: 'Beijing', lat: 39.9042, lng: 116.4074, type: 'capital', population: 21.5 },
    { name: 'Moscow', lat: 55.7558, lng: 37.6173, type: 'capital', population: 12.5 },
    { name: 'Berlin', lat: 52.52, lng: 13.405, type: 'capital', population: 3.7 },
    { name: 'Paris', lat: 48.8566, lng: 2.3522, type: 'capital', population: 2.1 },
    { name: 'Brasilia', lat: -15.8267, lng: -47.9218, type: 'capital', population: 3.0 },
    { name: 'New Delhi', lat: 28.6139, lng: 77.209, type: 'capital', population: 29.0 },
    { name: 'Canberra', lat: -35.2809, lng: 149.13, type: 'capital', population: 0.4 },
    { name: 'Ottawa', lat: 45.4215, lng: -75.6972, type: 'capital', population: 1.0 },
    { name: 'Bern', lat: 46.948, lng: 7.4474, type: 'capital', population: 0.1 },
    { name: 'Astana', lat: 51.1694, lng: 71.4491, type: 'capital', population: 1.2 },
];

// Trade Routes (Supply Lines)
const ROUTES = [
    { startLat: 51.9225, startLng: 4.47917, endLat: 40.7128, endLng: -74.006 }, // Rotterdam -> NY
    { startLat: 1.3521, startLng: 103.8198, endLat: 31.2304, endLng: 121.4737 }, // Singapore -> Shanghai
    { startLat: 25.2048, startLng: 55.2708, endLat: 19.076, endLng: 72.8777 }, // Dubai -> Mumbai
    { startLat: 51.9225, startLng: 4.47917, endLat: 25.2048, endLng: 55.2708 }, // Rotterdam -> Dubai
    { startLat: 29.7604, startLng: -95.3698, endLat: 51.9225, endLng: 4.47917 }, // Houston -> Rotterdam
    { startLat: 35.6762, startLng: 139.6503, endLat: 1.3521, endLng: 103.8198 }, // Tokyo -> Singapore
    { startLat: -23.9618, startLng: -46.3322, endLat: 36.1408, endLng: -5.4562 }, // Santos -> Algeciras
    { startLat: 40.7128, startLng: -74.006, endLat: 51.5074, endLng: -0.1278 }, // NY -> London (Data-Line)
    { startLat: 55.7558, startLng: 37.6173, endLat: 51.1694, endLng: 71.4491 }, // Moscow -> Astana
];

export default function Globe3D() {
    const globeEl = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
    const [zoomLevel, setZoomLevel] = useState(1);

    // Resize handling
    useEffect(() => {
        const handleResize = () => {
            if (containerRef.current) {
                setDimensions({
                    width: containerRef.current.offsetWidth,
                    height: containerRef.current.offsetHeight,
                });
            }
        };

        window.addEventListener('resize', handleResize);
        // Initial resize to fit container
        setTimeout(handleResize, 100);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Update zoom state (approximate based on altitude)
    const onZoom = () => {
        if (globeEl.current) {
            const altitude = globeEl.current.pointOfView().altitude;
            // In react-globe.gl, altitude 2.5 is far, 0.1 is very close
            // We invert logic: smaller altitude = higher zoom
            setZoomLevel(altitude);
        }
    };

    // Filter labels based on zoom
    const sensitiveLabels = useMemo(() => {
        // Threshold: if altitude < 1.0 (zoomed in), show capitals
        const SHOW_CAPITALS_THRESHOLD = 1.0;

        return CITIES.filter(city => {
            if (city.type === 'hub') return true; // Always show hubs
            if (city.type === 'capital') return zoomLevel < SHOW_CAPITALS_THRESHOLD; // Only when zoomed in
            return false;
        });
    }, [zoomLevel]);

    return (
        <div ref={containerRef} className="w-full h-full relative bg-[#0D1117] rounded-3xl overflow-hidden shadow-2xl border border-white/5">

            {/* Decorative Overlays */}
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <h3 className="text-white font-actioness text-2xl tracking-wider">GLOBAL_OPERATIONS</h3>
                <div className="flex items-center gap-2 mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-[10px] font-mono text-primary uppercase">Live_Tracking // {CITIES.length} Nodes</span>
                </div>
            </div>

            <div className="absolute bottom-4 right-4 z-10 pointer-events-none text-right">
                <span className="block text-[8px] font-mono text-gray-500 uppercase">Altitude: {zoomLevel.toFixed(2)}</span>
                <span className="block text-[8px] font-mono text-gray-500 uppercase">Projection: Orthographic_3D</span>
            </div>

            <Globe
                ref={globeEl}
                width={dimensions.width}
                height={dimensions.height}
                backgroundColor="rgba(0,0,0,0)"
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"

                // --- POINTS (CITIES) ---
                pointsData={sensitiveLabels}
                pointLat="lat"
                pointLng="lng"
                pointColor={(d: any) => d.type === 'hub' ? '#39FF14' : '#00FFFF'}
                // pointAltitude removed per lint error (may not be supported in this version types)
                // pointRadius removed per lint error (may not be supported in this version types)
                pointsMerge={true}
                // pointPulseRipple removed per lint error (may not be supported in this version types)

                // --- LABELS ---
                labelsData={sensitiveLabels}
                labelLat="lat"
                labelLng="lng"
                labelText="name"
                labelSize={(d: any) => d.type === 'hub' ? 1.5 : 1.0}
                labelDotRadius={(d: any) => d.type === 'hub' ? 0.5 : 0.3}
                labelColor={(d: any) => d.type === 'hub' ? 'rgba(57, 255, 20, 0.85)' : 'rgba(0, 255, 255, 0.75)'}
                labelResolution={2}
                labelAltitude={0.03}

                // --- ARCS (ROUTES) ---
                arcsData={ROUTES}
                arcStartLat="startLat"
                arcStartLng="startLng"
                arcEndLat="endLat"
                arcEndLng="endLng"
                arcColor={() => ['rgba(57, 255, 20, 0)', 'rgba(57, 255, 20, 0.8)', 'rgba(57, 255, 20, 0)']} // Gradient
                arcDashLength={0.4}
                arcDashGap={0.2}
                arcDashAnimateTime={2000}
                arcStroke={0.5}

                // --- INTERACTION ---
                onZoom={onZoom}
                atmosphereColor="#39FF14"
                atmosphereAltitude={0.150}
            />
        </div>
    );
}
