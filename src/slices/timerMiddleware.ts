import { Middleware } from '@reduxjs/toolkit';
import { RootState } from '../store/store';
import { startTimer, stopTimer, updateTimer} from '../slices/timerSlice';

const TICKER_PERIOD = 1000;

export const timerMiddleware = (): Middleware<unknown, RootState> => {
    return (store) => {
        let timer: NodeJS.Timeout | null = null;
        return (next) => (action) => {
            if (startTimer.match(action)) {
                    //очистка таймера
                    if (timer !== null) {
                      console.warn('Таймер уже запущен, очищаем предыдущий...');
                      clearInterval(timer);
                      timer = null;
                    }
               // запуск
               timer= setInterval(
          () => store.dispatch(updateTimer()),
                  TICKER_PERIOD
                );
                return next(action);

            } else if (stopTimer.match(action)) {

               if (timer)
                clearInterval(timer);
                timer = null;
                return next(action);
            } else {
                return next(action);
            }
        }
    }
}