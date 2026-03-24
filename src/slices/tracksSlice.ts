import { TrackModel } from '../models/Track';
import { tracks } from '../data/tracks'
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TrackListState {
	tracks: TrackModel[]
}

export const initialState: TrackListState = {
 tracks
};

const trackSlice = createSlice({
  // Имя слайса используется как ключ в корневом состоянии
  name: 'tracks',
  initialState,
  reducers: {
    //Первый action
    toggleLike: (state, action: PayloadAction<TrackModel>)=> {
      const {id} = action.payload;
      const likedTrack = state.tracks.find(track => track.id === id)
      if (likedTrack)
        likedTrack.isLiked = !likedTrack.isLiked;
    }
  },
  selectors: {
    getTrackList: (state) => state.tracks,
  },

});

  export const {toggleLike} = trackSlice.actions;
  export const {getTrackList}  = trackSlice.selectors;
  export const trackSliceReducer = trackSlice.reducer;
  export default trackSlice;