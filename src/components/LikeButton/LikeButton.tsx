import './styles.css';
import { TrackModel } from '../../models/Track';
import { useDispatch } from '../../store/hooks';
import { toggleLike } from '../../slices/tracksSlice';

interface LikeButtonProps {
    track: TrackModel
}

export const LikeButton = ({track}: LikeButtonProps) => {
  const dispatch= useDispatch();

  const handleToggleLIke = () =>{
    dispatch(toggleLike(track));
  }

    return (
        <button onClick={handleToggleLIke} className='like-button'>
            {
                track.isLiked ?
                    'дизлайк' :
                    'лайк'
            }
        </button>
    )
}