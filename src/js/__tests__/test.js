import GameSavingLoader from '../app.js';
import read from '../reader.js';
import json from '../parser.js';

jest.mock('../reader');
jest.mock('../parser');

beforeEach(() => jest.clearAllMocks());

describe('GameSavingLoader', () => {
  test('возвращает распарсенный объект сохранения', async () => {
    const buffer = new ArrayBuffer(8);
    const expected = {
      id: 9,
      created: 1546300800,
      userInfo: {
        id: 1, name: 'Hitman', level: 10, points: 2000,
      },
    };

    read.mockResolvedValueOnce(buffer);
    json.mockResolvedValueOnce(expected);

    await expect(GameSavingLoader.load()).resolves.toEqual(expected);
  });

  test('передаёт буфер из read в json', async () => {
    const buffer = new ArrayBuffer(8);

    read.mockResolvedValueOnce(buffer);
    json.mockResolvedValueOnce('любое значение');

    await GameSavingLoader.load();

    expect(json).toHaveBeenCalledWith(buffer);
  });

  test('ошибка read доходит до вызывающего кода', async () => {
    read.mockRejectedValueOnce(new Error('файл не найден'));

    await expect(GameSavingLoader.load()).rejects.toThrow('файл не найден');
    expect(json).not.toHaveBeenCalled();
  });

  test('ошибка парсинга JSON доходит до вызывающего кода', async () => {
    read.mockResolvedValueOnce(new ArrayBuffer(8));
    json.mockRejectedValueOnce(new Error('Unexpected token'));

    await expect(GameSavingLoader.load()).rejects.toThrow('Unexpected token');
  });
});
