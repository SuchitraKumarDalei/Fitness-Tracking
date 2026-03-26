import { useContext, useEffect, useState } from 'react'
import { AuthContext } from 'react-oauth2-code-pkce'
import { useDispatch } from 'react-redux';
import { setCredentials } from './store/authSlice';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ActivityDetail from './components/ActivityDetail';

function App() {
  const [authReady, setAuthReady] = useState(false);
  const { token, tokenData, logIn, logOut, isAuthenticated } = useContext(AuthContext);
  const dispatch = useDispatch();
  const location = useLocation();

  function ProtectedRoute({ children }) {
    if (!token) {
      return <Navigate to="/" />;
    }
    return children;
  }
  function PublicRoute({ children }) {
    if (token) {
      return <Navigate to="/activities" />;
    }
    return children;
  }

  useEffect(() => {
    if (token) {
      dispatch(setCredentials({ token, user: tokenData }));
      setAuthReady(true);
    }
  }, [token, tokenData, dispatch])
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } />

        <Route path="/activities" element={
          <ProtectedRoute>
            <ActivitiesPage />
          </ProtectedRoute>
        } />

        <Route path="/activities/:id" element={
          <ProtectedRoute>
            <ActivityDetail />
          </ProtectedRoute>
        } />
      </Routes>

      <Footer />
    </>
  )
}

export default App
