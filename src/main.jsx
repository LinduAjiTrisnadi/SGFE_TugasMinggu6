import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import "./assets/css/todolist.css";
// import App from './App.jsx';
import ProfileTodo from './pages/ProfilTodo';
import './global.css'
import { createBrowserRouter,RouterProvider } from 'react-router';

const router = createBrowserRouter([
  {
    path:'*',
    element: <h1>Page not found</h1>
  },
  {
    path: './profile-todo',
    element:  <ProfileTodo />
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router}/>
  </StrictMode>,
);
