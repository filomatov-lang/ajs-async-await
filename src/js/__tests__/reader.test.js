import read from '../reader.js';

describe('read function', () => {
  test('возвращает buffer с закодированной строкой', async () => {
    const data = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';
    const codes = Array.from(data).map((char) => char.charCodeAt(0));
    const expected = new Uint16Array(codes);
    const result = await read();

    expect(new Uint16Array(result)).toEqual(expected);
  });
});
