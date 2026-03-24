import {
  useDispatch as dispatchHook,
  useSelector as selectorHook
} from 'react-redux';
import { RootState, AppDispatch } from './store';

export const useDispatch = dispatchHook.withTypes<AppDispatch>();
export const useSelector = selectorHook.withTypes<RootState>();