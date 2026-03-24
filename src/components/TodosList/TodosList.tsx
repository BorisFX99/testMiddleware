import './styles.css';
import { RingLoader } from 'react-spinners';
import { useSelector, useDispatch } from '../../store/hooks'
import { getTodosSelector } from '../../slices/todosSlice';
import { getAllTodos } from '../../slices/Thunks/todosThunks';
import { Todo } from '../Todo/Todo';



export const TodoList = () => {

    const dispatch = useDispatch();
    const todos = useSelector(getTodosSelector);

    const handleGetTodos = () =>{
      dispatch(getAllTodos());
    }

    return (
      <div className="todoList-container">
        <h2>Список задач</h2>

        {/* Loading состояние */}
        {todos.loading && (
                <div className="loading-state">
                    <p>Идет загрузка...</p>
                   <div className="spinner">
                    <RingLoader color="#b407cbff"
                     size={30} // Меньший размер

                     cssOverride={{ display: 'block' }}  />
                   </div>
                </div>
            )}
         {/* Rejected состояние */}
            {todos.error && !todos.loading && (
                <div className="error-state">
                    <p>Ошибка: {todos.error}</p>
                </div>
            )}
          {/* Fulfilled состояние */}
        {!todos.error && !todos.loading && (
        <div className='todoList'>
            {todos.todos.map((todo) => (
                <Todo
                    key={todo.id}
                    todo = {todo}
                />
            ))}
        </div>
        )}
        <button onClick = {handleGetTodos} className="retry-button"> Обновить список Todos</button>
      </div>
    )
}