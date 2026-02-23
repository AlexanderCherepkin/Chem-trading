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
    private maxRetries = 3;

    constructor(url: string) {
        this.url = url;
        this.lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    }

    /**
     * Diagnostic method to verify audio capabilities before attempting full fetch.
     */
    async checkUp(): Promise<boolean> {
        try {
            const Win = window as any;
            const AudioContextClass = Win.AudioContext || Win.webkitAudioContext;
            if (!AudioContextClass) {
                console.warn('[ScrollAudio] Browser does not support AudioContext.');
                return false;
            }
            // Quick HEAD request to verify file existence and accessibility
            const response = await fetch(this.url, { method: 'HEAD' });
            if (!response.ok) {
                console.warn(`[ScrollAudio] Checkup failed: Server returned ${response.status} for ${this.url}`);
                return false;
            }
            const type = response.headers.get('content-type');
            if (type && type.includes('text/html')) {
                console.warn(`[ScrollAudio] Checkup failed: Received HTML instead of audio for ${this.url}`);
                return false;
            }
            return true;
        } catch (error) {
            console.warn(`[ScrollAudio] Checkup failed due to network or CORS error:`, error);
            return false;
        }
    }

    private async fetchAndDecodeWithRetry(attempt = 1): Promise<AudioBuffer | null> {
        try {
            const response = await fetch(this.url);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status} - ${response.statusText}`);
            }

            // Validate content type roughly
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('text/html')) {
                throw new Error('Received HTML instead of audio buffer (likely a 404 page)');
            }

            const arrayBuffer = await response.arrayBuffer();
            if (!this.audioContext) throw new Error('AudioContext missing');

            const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
            return audioBuffer;
        } catch (error) {
            if (attempt < this.maxRetries) {
                console.warn(`[ScrollAudio] Decoding/fetching failed (Attempt ${attempt}/${this.maxRetries}). Retrying in ${attempt * 1000}ms...`);
                await new Promise(resolve => setTimeout(resolve, attempt * 1000));
                return this.fetchAndDecodeWithRetry(attempt + 1);
            }
            console.error(`[ScrollAudio] Final failure after ${this.maxRetries} attempts:`, error);
            return null;
        }
    }

    async init() {
        if (this.isLoaded) return;
        if (typeof window === 'undefined') return;

        try {
            const isViable = await this.checkUp();
            if (!isViable) {
                console.warn('[ScrollAudio] Initialization scrapped due to checkup failure. App will continue safely without ambient audio.');
                return;
            }

            const Win = window as any;
            const AudioContextClass = Win.AudioContext || Win.webkitAudioContext;
            this.audioContext = new AudioContextClass();

            if (this.audioContext) {
                this.gainNode = this.audioContext.createGain();
                this.gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                this.gainNode.connect(this.audioContext.destination);

                const audioBuffer = await this.fetchAndDecodeWithRetry();

                if (audioBuffer) {
                    this.source = this.audioContext.createBufferSource();
                    this.source.buffer = audioBuffer;
                    this.source.loop = true;
                    this.source.connect(this.gainNode);

                    this.isLoaded = true;

                    // User requested confirmation text/message for stable boot up
                    console.log('%c[SYS_AUDIO] Audio controller initialized successfully. System stable.', 'color: #39FF14; font-weight: bold; background: #0D1117; padding: 4px; border-radius: 4px;');
                }
            }
        } catch (error) {
            console.error('[ScrollAudio] Unexpected initialization error:', error);
        }
    }

    start() {
        if (!this.isLoaded || this.isPlaying || !this.source || !this.audioContext) return;

        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }

        try {
            this.source.start(0);
            this.isPlaying = true;
            this.setupScrollListener();
        } catch (e) {
            console.warn('[ScrollAudio] Could not start playback (possibly already started):', e);
        }
    }

    private setupScrollListener() {
        window.addEventListener('scroll', this.handleScroll, { passive: true });
    }

    public handleScroll = (input?: number | Event) => {
        if (!this.gainNode || !this.audioContext) return;

        let scrollDelta = 0;
        if (typeof input === 'number') {
            // Input is a normalized 0-1 value from Framer Motion useScroll
            scrollDelta = Math.abs(input - this.lastScrollY) * 1000;
            this.lastScrollY = input;
        } else {
            // Only read window.scrollY if explicitly called as a scroll listener
            // Reading scrollY is generally fast, but avoid doing it synchronously with DOM writes elsewhere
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
            try {
                this.source.stop();
            } catch (e) { }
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
export const activitiesAudio = new ScrollAudioController('/audio/activities.webm');
