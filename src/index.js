import './css/style.css';
import GameSavingLoader from './js/app.js';

(async () => {
  try {
    const saving = await GameSavingLoader.load();
    // eslint-disable-next-line no-console
    console.log(saving);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Возникла ошибка: ${error}`);
  }
})();
