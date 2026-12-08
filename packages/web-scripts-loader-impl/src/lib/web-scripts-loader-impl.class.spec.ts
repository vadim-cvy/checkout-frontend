import { describe, expect, it } from 'vitest';
import { WebScriptsLoaderImpl } from './web-scripts-loader-impl.class';

describe('WebScriptsLoaderImpl', () => {
  describe('loadScript', () => {
    it.each([
      { event: 'load', expected: true },
      { event: 'error', expected: false },
    ])('returns $expected on $event', async ({ event, expected }) => {
      const loader = new WebScriptsLoaderImpl();
      const src = '/test-script.js';
      const result = loader.loadScript(src);

      const script = document.head.querySelector(`script[src="${src}"]`);
      if (!(script instanceof HTMLScriptElement)) {
        throw new Error('Expected loadScript to append a script to document.head');
      }

      try {
        expect(script.async).toBe(true);
        script.dispatchEvent(new Event(event));
        await expect(result).resolves.toBe(expected);
      } finally {
        script.remove();
      }
    });
  });
});