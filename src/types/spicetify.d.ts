// Minimal typings for the parts of the Spicetify global this extension uses.
// Written by hand (not copied from spicetify-cli) so `npm run typecheck` works
// without pulling in the full upstream declaration file. Add members here as
// the code starts using them.

declare namespace Spicetify {
  namespace Player {
    /** Current player state; shape varies between Spotify versions, so fields are loose. */
    const data: {
      item?: any;
      duration?: number;
      is_paused?: boolean;
      [key: string]: any;
    } | undefined;
    function addEventListener(type: string, callback: (event?: any) => void): void;
    function back(): void;
    function next(): void;
    function togglePlay(): void;
    function toggleShuffle(): void;
    function toggleRepeat(): void;
    function toggleHeart(): void;
    function isPlaying(): boolean;
    function getProgress(): number;
    function getDuration(): number;
    function getVolume(): number;
    function setVolume(level: number): void;
    function seek(position: number): void;
    function getShuffle(): boolean;
    function getRepeat(): number;
  }

  namespace CosmosAsync {
    function get(url: string, body?: any, headers?: Record<string, string>): Promise<any>;
  }

  /** Internal Spotify platform APIs (History, LibraryAPI, ...); untyped upstream too. */
  const Platform: {
    History?: { push(path: string | { pathname: string }): void; [key: string]: any };
    LibraryAPI?: any;
    [key: string]: any;
  };

  namespace URI {
    function open(uri: string): void;
  }
}
