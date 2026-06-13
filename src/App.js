
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './view/Home/Home';
import Navbar from './components/Navbar/Navbar';
import { TicketsProvider } from './context/TicketsContext';
import Dashboard from './view/Home/Dashboard/Dashboard';

function App() {
  return (
    <TicketsProvider> 

  <BrowserRouter>
   <Navbar />
   <Routes>
    <Route path='/' element={<Home />} />
    <Route path='Dashboard' element={<Dashboard />} />
   </Routes>
   </BrowserRouter>


    </TicketsProvider>

 
  );
}

export default App;
