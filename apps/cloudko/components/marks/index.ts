import AeonEntertainmentMark from './AeonEntertainmentMark';
import AeonKaraokeMark from './AeonKaraokeMark';
import AeonMixerMark from './AeonMixerMark';
import FlyleafMark from './FlyleafMark';
import RunnerboxMark from './RunnerboxMark';
import SyntexaMark from './SyntexaMark';

/**
 * Registry of every brand mark on the site. Keys are what `lib/content` refers to,
 * so adding a product means adding a component here and nothing else.
 */
export const marks = {
  aeonEntertainment: AeonEntertainmentMark,
  aeonKaraoke: AeonKaraokeMark,
  aeonMixer: AeonMixerMark,
  flyleaf: FlyleafMark,
  runnerbox: RunnerboxMark,
  syntexa: SyntexaMark,
} as const;

export type MarkKey = keyof typeof marks;
