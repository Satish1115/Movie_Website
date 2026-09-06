import React, { useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Player from './pages/Player/Player';
import Search from './pages/Search/Search';
import MyList from './pages/MyList/MyList';
import NotFound from './pages/NotFound/NotFound';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("Logged In");
        // Only redirect to Home if they are on the login page
        if (window.location.pathname === '/login') {
          navigate('/');
        }
      } else {
        console.log("Logged Out");
        navigate('/login');
      }
    })
  }, [navigate])

  return (
    <div>
      <ToastContainer theme='dark' />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/player/:type/:id' element={<Player />} />
        <Route path='/search' element={<Search />} />
        <Route path='/browse/:type' element={<Search />} />
        <Route path='/mylist' element={<MyList />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
