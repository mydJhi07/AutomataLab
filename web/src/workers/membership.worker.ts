/// <reference lib="webworker" />
// Runs the derivation search off the main thread so a large search never freezes the page.
import { searchMembership } from '../engines/membership';
import type { Grammar } from '../engines/grammar';

interface Request {
  id: number;
  grammar: Grammar;
  target: string[];
  maxNodes: number;
}

self.onmessage = (event: MessageEvent<Request>) => {
  const { id, grammar, target, maxNodes } = event.data;
  try {
    const verdict = searchMembership(grammar, target, {
      maxNodes,
      onProgress: (explored, frontier) =>
        self.postMessage({ id, progress: { explored, frontier } }),
    });
    self.postMessage({ id, verdict });
  } catch (error) {
    self.postMessage({ id, error: (error as Error).message });
  }
};
