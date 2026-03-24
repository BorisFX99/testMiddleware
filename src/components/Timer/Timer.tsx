import clsx from 'clsx';
import './styles.css';
import { useEffect } from 'react';
import { useSelector, useDispatch } from '../../store/hooks';
import { getTimer, updateTimer, startTimer, stopTimer } from '../../slices/timerSlice'


export const Timer = () => {

  const handleClick = ( e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    if (target.dataset.name === 'run'){
      dispatch(startTimer());
      dispatch(updateTimer());
    }
    if (target.dataset.name === 'stop'){
      dispatch(stopTimer());
    }
  }
  const dispatch = useDispatch();
  const counter = useSelector(getTimer);

   useEffect(() => {
    dispatch(startTimer());
    return () => {
      dispatch(stopTimer());
    }
    }, [dispatch]);


    return (
      <div className='timer'>
        <div className='timer-container'>
            <button data-name='run' onClick={handleClick} className= {clsx('timer-button', !counter.isRanning && 'active')}>
              включить таймер
            </button>
            <button data-name='stop' onClick={handleClick} className= {clsx('timer-button', counter.isRanning && 'active')}>
              отключить
            </button>
        </div>
        <div className='count-container'>
            <span className='counter'>здесь должен быть таймер: {counter.timer} </span>
          </div>
       </div>
    )
}