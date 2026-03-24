import './styles.css';
import { ITodo } from '../../models/Todo';


export interface ITodoProps {
    todo:ITodo
}

export const Todo = ({todo}: ITodoProps) => {
    const {id, title, completed } = todo;

    return (
        <ul className={'todo-container'}>
            <li><h4>Номер задачи: {id}</h4></li>
           <li><p className='todoTitle'>{title}</p></li>
            <li>
            {completed && (
              <p className='todoNotComplited'>Не выполнено</p>
            )}
            {!completed && (
              <p className='todoComplited'>Выполнено</p>
            )}
            </li>
        </ul>
    )
}