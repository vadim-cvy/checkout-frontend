import { GooglepayCoreScriptValidator } from './googlepay-core-script-validator.class';

const createScriptEl = (src: string): HTMLScriptElement => {
  const scriptEl = document.createElement("script");
  scriptEl.src = src;
  scriptEl.async = true;

  return scriptEl
}

const waitScriptLoadingComplete = (
  scriptEl: HTMLScriptElement
): Promise<void> => {
  return new Promise<void>(resolve => {
    scriptEl.addEventListener('load', () => resolve())
    scriptEl.addEventListener('error', () => resolve())
  })
}

const createValidator = () => new GooglepayCoreScriptValidator({
  window: jsdom.window,
  maxWaitScriptLoadTimeMs: 0,
})

describe('GooglepayCoreScriptValidator', () => {
  describe('.validateCoreScript', () => {
    it('returns error when script tag is missing', async () => {
      const validator = createValidator()

      const scriptEl = createScriptEl('./random-script-src.js')
      document.head.appendChild(scriptEl)

      const validationResult = await validator.validateCoreScript()
      expect(validationResult.isValid).toBe(false)

      scriptEl.remove()
    })

    it('returns error when script hasn\'t been loaded', async () => {
      const validator = createValidator()

      const scriptEl = createScriptEl(validator['expectedSrc'])
      document.head.appendChild(scriptEl)

      const validationResult = await validator.validateCoreScript()
      expect(validationResult.isValid).toBe(false)

      scriptEl.remove()
    })

    it('returns success otherwise', async () => {
      const validator = createValidator()

      const scriptEl = createScriptEl(validator['expectedSrc'])
      document.head.appendChild(scriptEl)

      await waitScriptLoadingComplete(scriptEl)

      const validationResult = await validator.validateCoreScript()
      expect(validationResult.isValid).toBe(true)

      scriptEl.remove()
    })
  })
});
