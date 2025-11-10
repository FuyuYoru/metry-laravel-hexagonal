import { Provider } from 'react-redux';
import { store } from './store/rootStore';
import { AuthProvider } from './providers/AuthProvider';
import { RouterProvider } from './providers/RouterProvider';

function App() {
    return (
        <Provider store={store}>
            <AuthProvider>
                <RouterProvider />
            </AuthProvider>
        </Provider>
    );
}

export default App;