import { describe, expect, it } from 'vitest';
import { WebScriptsResolverDynamic } from './web-scripts-resolver-dynamic.class';

const createResolverInstance = (): WebScriptsResolverDynamic =>
  // @ts-expect-error private constructor is accessed intentionally
  new WebScriptsResolverDynamic()

describe('WebScriptsResolverDynamic', () => {
  describe('resolveScript', () => {
    it.each([
      { event: 'load', expected: true },
      { event: 'error', expected: false },
    ])('returns $expected on $event', async ({ event, expected }) => {
      const resolver = createResolverInstance();
      const src = '/test-script.js';
      const result = resolver.resolveScript(src);

      const script = document.head.querySelector(`script[src="${src}"]`);
      if (!(script instanceof HTMLScriptElement)) {
        throw new Error('Expected resolveScript to append a script to document.head');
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
      const resolver = createResolverInstance();
      const src = '/create-one-script-tag.js';
      const selector = `script[src="${src}"]`;
      const findScripts = () => document.head.querySelectorAll<HTMLScriptElement>(selector);

      for (let i = 0; i <= 1; i++) {
        resolver.resolveScript(src)
      }

      expect(findScripts()).toHaveLength(1);
    });

    it('returns the same promise when called with the same src', async () => {
      const resolver = createResolverInstance();
      const src = '/return-same-promise.js';

      const first = resolver.resolveScript(src)
      const second = resolver.resolveScript(src)

      expect(first).toStrictEqual(second)
    });
  });
});