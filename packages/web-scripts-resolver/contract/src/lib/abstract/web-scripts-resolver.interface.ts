export interface IWebScriptsResolver {
  resolveScript(src: string): Promise<boolean>;
}