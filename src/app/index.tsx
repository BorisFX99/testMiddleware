import { Layout } from '../components/Layout/Layout';
import { TrackList } from '../components/TrackList/TrackList';
import { useSelector } from '../store/hooks';
import { getTrackList } from '../slices/tracksSlice';
import { Timer } from '../components/Timer/Timer';
import { TodoList } from '../components/TodosList/TodosList';
import { LoginForm } from '../components/Form/Form';

export const App = () => {

	const tracks = useSelector(getTrackList);

	return (
		<Layout>
			<TrackList tracks={tracks}/>
      <Timer />
      <TodoList />
      <LoginForm />
		</Layout>
	)
}