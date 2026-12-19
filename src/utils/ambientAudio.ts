import { INVITATION_DATA } from '../data/invitationData';

type Listener = (playing: boolean) => void;

/**
 * Singleton background music controller using the client's supplied MP3 file.
 * - Creates exactly one HTMLAudioElement at module level (never recreated on scroll/re-render).
 * - Starts synchronously on user gesture for iOS Safari & mobile browser compliance.
 * - Loops continuously at a comfortable volume and preserves playback position across pauses.
 */
class InvitationAudioController {
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  private playing = false;

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = new Audio(INVITATION_DATA.audio.trackPath);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.45;

      el.addEventListener('play', () => {
        this.playing = true;
        this.emit();
      });

      el.addEventListener('pause', () => {
        this.playing = false;
        this.emit();
      });

      el.addEventListener('error', () => {
        this.playing = false;
        this.emit();
      });

      this.audio = el;
    }
    return this.audio;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.playing);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn(this.playing));
  }

  /**
   * Call directly inside a click/tap handler (before async delays) so iOS Safari allows audio.
   */
  public async play(): Promise<boolean> {
    const audio = this.ensureAudio();
    try {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      this.playing = true;
      this.emit();
      return true;
    } catch {
      this.playing = false;
      this.emit();
      return false;
    }
  }

  public pause(): void {
    if (!this.audio) return;
    this.audio.pause();
    this.playing = false;
    this.emit();
  }

  public async toggle(): Promise<boolean> {
    if (this.playing) {
      this.pause();
      return false;
    }
    return this.play();
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const musicController = new InvitationAudioController();
