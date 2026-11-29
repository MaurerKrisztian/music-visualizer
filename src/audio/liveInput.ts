// Live audio input: the sound of this computer (screen / tab sharing with
// audio) or the microphone. The audio is only analysed, never played back, so
// there is no echo. Browser processing (echo cancelling, noise suppression,
// auto gain) is switched off so the visuals see the music as it is.

export type LiveSource = 'screen' | 'mic';

/** Phones and tablets cannot share other apps' sound with a web page. */
export function canShareComputerAudio(): boolean {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getDisplayMedia) return false;
    return !window.matchMedia?.('(hover: none)').matches;
}

export function canUseMicrophone(): boolean {
    return typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;
}

/** Thrown when the user shared a screen or window without its sound. */
export class NoAudioSharedError extends Error {
    constructor() {
        super('no audio was shared');
    }
}

export class LiveInput {
    readonly ctx: AudioContext;
    readonly left: Float32Array;
    readonly right: Float32Array;
    onEnded: (() => void) | null = null;
    private stream: MediaStream | null = null;
    private readonly aL: AnalyserNode;
    private readonly aR: AnalyserNode;
    private stereo = true;
    private closed = false;

    /** Create it inside the click handler (browsers only allow audio after a user gesture). */
    constructor(bufferSize: (sampleRate: number) => number) {
        this.ctx = new AudioContext();
        void this.ctx.resume();
        const size = bufferSize(this.ctx.sampleRate);
        this.aL = this.ctx.createAnalyser();
        this.aR = this.ctx.createAnalyser();
        for (const a of [this.aL, this.aR]) {
            a.fftSize = size;
            a.smoothingTimeConstant = 0;
        }
        this.left = new Float32Array(size);
        this.right = new Float32Array(size);
    }

    get sampleRate(): number {
        return this.ctx.sampleRate;
    }

    /** Asks for the source (the browser shows its picker / permission prompt). */
    async open(kind: LiveSource): Promise<void> {
        const clean = { echoCancellation: false, noiseSuppression: false, autoGainControl: false };
        let stream: MediaStream;
        if (kind === 'screen') {
            stream = await navigator.mediaDevices.getDisplayMedia({
                // a picture has to be shared too; keep it tiny and slow, it is not used
                video: { frameRate: { ideal: 1, max: 5 }, width: { ideal: 320 }, height: { ideal: 180 } },
                audio: clean,
                // Chrome hints: offer the computer's sound, and not this tab itself
                systemAudio: 'include',
                selfBrowserSurface: 'exclude',
                surfaceSwitching: 'include',
            } as DisplayMediaStreamOptions);
            if (!stream.getAudioTracks().length) {
                stream.getTracks().forEach((t) => t.stop());
                throw new NoAudioSharedError();
            }
        } else {
            stream = await navigator.mediaDevices.getUserMedia({ audio: clean });
        }
        if (this.closed) {
            stream.getTracks().forEach((t) => t.stop());
            return;
        }
        this.stream = stream;
        const audio = stream.getAudioTracks()[0];
        this.stereo = (audio.getSettings().channelCount ?? 2) > 1;
        // "Stop sharing" in the browser bar, or the microphone being unplugged
        for (const t of stream.getTracks()) t.addEventListener('ended', () => this.onEnded?.());
        const src = this.ctx.createMediaStreamSource(stream);
        const split = this.ctx.createChannelSplitter(2);
        src.connect(split);
        split.connect(this.aL, 0);
        split.connect(this.aR, 1);
        // analysers only run while connected to the output; a silent gain keeps the speakers quiet
        const mute = this.ctx.createGain();
        mute.gain.value = 0;
        this.aL.connect(mute);
        this.aR.connect(mute);
        mute.connect(this.ctx.destination);
        await this.ctx.resume();
    }

    /** Copies the newest samples into `left` / `right`. */
    read(): void {
        this.aL.getFloatTimeDomainData(this.left);
        if (this.stereo) this.aR.getFloatTimeDomainData(this.right);
        else this.right.set(this.left);
    }

    close(): void {
        this.closed = true;
        this.onEnded = null;
        this.stream?.getTracks().forEach((t) => t.stop());
        this.stream = null;
        void this.ctx.close().catch(() => undefined);
    }
}
