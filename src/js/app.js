import read from './reader';
import json from './parser';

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
