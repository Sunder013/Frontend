import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './Home';
import Patients from './Patients';
import Doctors from './Doctors';
import SingleDoctor from './SingleDoctor';
import Login from './Login';
import Navbar from './Navbar';
import NotFound from './NotFound';
import ProtectedRoutes from './ProtectedRoutes';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/patients"
          element={
            <ProtectedRoutes>
              <Patients />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/doctors"
          element={
            <ProtectedRoutes>
              <Doctors />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/doctors/:id"
          element={
            <ProtectedRoutes>
              <SingleDoctor />
            </ProtectedRoutes>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;