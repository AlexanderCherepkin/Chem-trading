/**
 * ScrollAudioController
 * Manages ambient background music that responds to user scroll activity.
 */
export class ScrollAudioController {
    private audioContext: AudioContext | null = null;
    private source: AudioBufferSourceNode | null = null;
    private gainNode: GainNode | null = null;
    private isLoaded = false;
    private isPlaying = false;
    private lastScrollY = 0;
    private scrollTimeout: any = null;

    private url: string;

    constructor(url: string) {
        this.url = url;
        this.lastScrollY = window.scrollY;
    }

    async init() {
        if (this.isLoaded) return;

        try {
            const Win = window as any;
            const AudioContextClass = Win.AudioContext || Win.webkitAudioContext;
            this.audioContext = new AudioContextClass();

            if (this.audioContext) {
                this.gainNode = this.audioContext.createGain();
                this.gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                this.gainNode.connect(this.audioContext.destination);

                const response = await fetch(this.url);
                const arrayBuffer = await response.arrayBuffer();
                const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);

                this.source = this.audioContext.createBufferSource();
                this.source.buffer = audioBuffer;
                this.source.loop = true;
                this.source.connect(this.gainNode);

                this.isLoaded = true;
                console.log('Audio controller initialized');
            }
        } catch (error) {
            console.error('Failed to initialize audio controller:', error);
        }
    }

    start() {
        if (!this.isLoaded || this.isPlaying || !this.source || !this.audioContext) return;

        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }

        this.source.start(0);
        this.isPlaying = true;
        this.setupScrollListener();
    }

    private setupScrollListener() {
        window.addEventListener('scroll', this.handleScroll);
    }

    public handleScroll = (input?: number | Event) => {
        if (!this.gainNode || !this.audioContext) return;

        let scrollDelta = 0;
        if (typeof input === 'number') {
            scrollDelta = Math.abs(input - this.lastScrollY) * 1000;
            this.lastScrollY = input;
        } else {
            const currentScrollY = window.scrollY;
            scrollDelta = Math.abs(currentScrollY - this.lastScrollY);
            this.lastScrollY = currentScrollY;
        }

        // Increase volume based on movement
        const targetGain = Math.min(0.3, scrollDelta / 50); // Cap gain at 0.3

        this.gainNode.gain.setTargetAtTime(targetGain, this.audioContext.currentTime, 0.1);

        // Fade out when scrolling stops
        clearTimeout(this.scrollTimeout);
        this.scrollTimeout = setTimeout(() => {
            if (this.gainNode && this.audioContext) {
                this.gainNode.gain.setTargetAtTime(0.05, this.audioContext.currentTime, 1.5); // Stay at low ambient level
            }
        }, 500);
    };

    stop() {
        if (this.source && this.isPlaying) {
            this.source.stop();
            this.isPlaying = false;
            window.removeEventListener('scroll', this.handleScroll);
        }
    }

    setVolume(volume: number) {
        if (this.gainNode && this.audioContext) {
            this.gainNode.gain.setTargetAtTime(volume, this.audioContext.currentTime, 0.1);
        }
    }
}

// Global instance for shared use
export const activitiesAudio = new ScrollAudioController(
    'https://cdn.pixabay.com/download/audio/2022/03/10/audio_c36bf6f3a3.mp3?filename=ambient-scifi-drone-10501.mp3'
);
