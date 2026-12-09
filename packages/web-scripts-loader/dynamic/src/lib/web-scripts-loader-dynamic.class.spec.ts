import { describe, expect, it } from 'vitest';
import { WebScriptsLoaderDynamic } from './web-scripts-loader-dynamic.class';

const createLoaderInstance = () =>
  // @ts-expect-error private constructor is accessed intentionally
  new WebScriptsLoaderDynamic()

describe('WebScriptsLoaderDynamic', () => {
  describe('loadScript', () => {
    it.each([
      { event: 'load', expected: true },
      { event: 'error', expected: false },
    ])('returns $expected on $event', async ({ event, expected }) => {
      const loader = createLoaderInstance();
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

    it('creates only 1 script tag when called with the same src', async () => {
      const loader = createLoaderInstance();
      const src = '/create-one-script-tag.js';
      const selector = `script[src="${src}"]`;
      const findScripts = () => document.head.querySelectorAll<HTMLScriptElement>(selector);

      for (let i = 0; i <= 1; i++) {
        loader.loadScript(src)
      }

      expect(findScripts()).toHaveLength(1);
    });

    it('returns the same promise when called with the same src', async () => {
      const loader = createLoaderInstance();
      const src = '/return-same-promise.js';

      const first = loader.loadScript(src)
      const second = loader.loadScript(src)

      expect(first).toStrictEqual(second)
    });
  });
});