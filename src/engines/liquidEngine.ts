/**
 * Liquid template rendering engine using LiquidJS.
 */

import { Liquid } from 'liquidjs';

const engine = new Liquid({
  strictFilters: false,
  strictVariables: false,
});

export async function render(template: string, dataJson: string): Promise<string> {
  try {
    const data = JSON.parse(dataJson);
    const result = await engine.parseAndRender(template, data);
    return result;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Liquid rendering failed: ${message}`);
  }
}
