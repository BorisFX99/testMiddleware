import { configureStore, combineSlices } from '@reduxjs/toolkit';
import  trackSlice  from '../slices/tracksSlice';
import timerSlice from '../slices/timerSlice';
import todosSlice from '../slices/todosSlice';
import formSlice from '../slices/authFormSlice';
import { timerMiddleware } from '../slices/timerMiddleware'


export const rootReducer = combineSlices(trackSlice, timerSlice, todosSlice, formSlice);

export const store = configureStore({
  reducer: rootReducer,
   middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(timerMiddleware());
    }
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;