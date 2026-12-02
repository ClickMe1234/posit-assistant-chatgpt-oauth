export const ADD = 'authentication.addCustomProvider';
export const REMOVE = 'authentication.removeCustomProvider';
export const EDITOR = 'posit-assistant.configureProviders';

export function providerMechanism(commands: readonly string[]) {
  if (commands.includes(ADD) && commands.includes(REMOVE)) return 'legacy';
  if (commands.includes(EDITOR)) return 'assistant-editor';
  return 'unavailable';
}
