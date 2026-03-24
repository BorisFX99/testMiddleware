import { createRoot } from 'react-dom/client';
import { App } from './app';
import { StrictMode } from 'react';
import { Provider } from 'react-redux';
import {store} from './store/store';


const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);
root.render(
	<StrictMode>
		<Provider store={store}>
			<App />
		</Provider>
	</StrictMode>
);
console.log('✅ index.tsx завершил выполнение:', Date.now());