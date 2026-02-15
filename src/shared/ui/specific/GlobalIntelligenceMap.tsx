import { useRef, useState, useEffect } from 'react';
import Globe from 'react-globe.gl';
import type { NewsItem } from '@/shared/types/news';

interface GlobalIntelligenceMapProps {
    news: NewsItem[];
    onNodeClick: (news: NewsItem) => void;
}

export default function GlobalIntelligenceMap({ news, onNodeClick }: GlobalIntelligenceMapProps) {
    const globeEl = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 400, height: 300 });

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
        setTimeout(handleResize, 100);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const newsNodes = news
        .filter(item => item.location)
        .map(item => ({
            ...item.location!,
            news: item,
            size: 1.5,
            color: item.sentiment === 'positive' ? '#39FF14' : item.sentiment === 'negative' ? '#EF4444' : '#FFFFFF'
        }));

    return (
        <div ref={containerRef} className="w-full h-full relative group">
            <Globe
                ref={globeEl}
                width={dimensions.width}
                height={dimensions.height}
                backgroundColor="rgba(0,0,0,0)"
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                pointsData={newsNodes}
                pointLat="lat"
                pointLng="lng"
                pointColor="color"
                pointRadius={0.8}
                pointsMerge={false}
                onPointClick={(d: any) => onNodeClick(d.news)}

                labelsData={newsNodes}
                labelLat="lat"
                labelLng="lng"
                labelText="name"
                labelSize={2.0}
                labelDotRadius={0.8}
                labelColor={(d: any) => d.color}
                labelResolution={3}
                labelIncludeDot={true}

                atmosphereColor="#39FF14"
                atmosphereAltitude={0.2}
            />

            <div className="absolute top-4 left-4 pointer-events-none">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-[10px] font-mono text-primary uppercase tracking-widest">Geo_Intel_Active</span>
                </div>
            </div>
        </div>
    );
}
