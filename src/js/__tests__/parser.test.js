import json from '../parser.js';

describe('json function', () => {
  test('декодирует ArrayBuffer обратно в строку', async () => {
    const string = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';
    const codes = Array.from(string).map((char) => char.charCodeAt(0));
    const buffer = new Uint16Array(codes);
    const result = await json(buffer);

    expect(result).toBe(string);
  });
});
