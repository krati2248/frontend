import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './Layout/MainLayout';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import { ToastContainer,toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import History from './pages/History';
import Summary from './pages/Summary';

const AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element:<Home/>
      },
      {
        path: '/register',
        element:<Register/>
      },
      {
        path: '/login',
        element:<Login/>
      },
      {
        path: '/profile',
        element:<Profile/>
      },
      {
        path: '/getAll',
        element:<History/>
      },
      {
        path: '/getSummary/:id',
        element:<Summary/>
      }
    ]
  }
])
function App() {
  return (
    <>
      <RouterProvider router={AppRouter} />
      <ToastContainer position='top-right'  autoClose={2000}/>
    </>
   )
}

export default App
