export interface IWebScriptsLoader {
  loadScript(url: string): Promise<boolean>;
}