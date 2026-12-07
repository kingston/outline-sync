import { describe, expect, it } from 'vitest';

import { configSchema } from './config.js';

describe('configSchema', () => {
  it('should apply nested defaults when optional blocks are omitted', () => {
    const config = configSchema.parse({});

    expect(config.outline.apiUrl).toBe('https://app.getoutline.com/api');
    expect(config.behavior).toEqual({
      skipMetadata: false,
      cleanupAfterDownload: true,
      includeImages: true,
    });
    expect(config.mcp).toEqual({ transport: 'stdio', port: 3000 });
  });

  it('should apply collection MCP defaults when mcp is omitted', () => {
    const config = configSchema.parse({ collections: [{ urlId: 'abc' }] });

    expect(config.collections[0]?.mcp).toEqual({
      enabled: false,
      readOnly: false,
    });
  });

  it('should reject an invalid apiUrl', () => {
    const result = configSchema.safeParse({ outline: { apiUrl: 'nope' } });

    expect(result.success).toBe(false);
  });
});
