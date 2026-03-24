import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ITimer {
	timer: number;
  isRanning: boolean;
}

export const initialState: ITimer= {
 timer: 0,
 isRanning:false,
};

const timerSlice = createSlice({
  // Имя слайса используется как ключ в корневом состоянии
  name: 'timer',
  initialState,
  reducers: {
    //Первый action
    updateTimer: (state)=> {
        state.timer += 1;
    },

    startTimer: (state)=>{
      state.isRanning = true;
    },

    stopTimer: (state)=>{
      state.isRanning = false;
    }
  },

  selectors: {
    getTimer: (state) => state,
  },

});

  export const {updateTimer, startTimer, stopTimer} = timerSlice.actions;
  export const {getTimer}  = timerSlice.selectors;
  export const timerSliceReducer = timerSlice.reducer;
  export default timerSlice;