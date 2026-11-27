import read from './reader.js';
import json from './parser.js';

export default class GameSavingLoader {
  static async load() {
    try {
      const data = await read();
      return await json(data);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(`Возникла ошибка: ${error}`);
      throw error;
    }
  }
}
