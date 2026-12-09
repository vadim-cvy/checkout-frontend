export interface IWebScriptsLoader {
  loadScript(src: string): Promise<boolean>;
}