
import './App.css'
import { Route, Routes } from 'react-router-dom';
import Register from './features/auth/components/Register';

const App = () => {
  return (
     <>
        <Routes>
           <Route path="/" element={<Register/>} />
        </Routes>
     </>
  );
};

export default App
