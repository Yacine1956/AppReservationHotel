import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import HotelDetail from './pages/HotelDetail';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import Confirmation from './pages/Confirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import MyReservations from './pages/MyReservations';
import Admin from './pages/Admin';


function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/"                       element={<Home />} />
                <Route path="/hotels/:id"             element={<HotelDetail />} />
                <Route path="/booking/:roomId"        element={<Booking />} />
                <Route path="/payment/:reservationId" element={<Payment />} />
                <Route path="/confirmation/:id"       element={<Confirmation />} />
                <Route path="/login"                  element={<Login />} />
                <Route path="/register"               element={<Register />} />
                <Route path="/my-reservations"        element={<MyReservations />} />
                <Route path="/admin"                  element={<Admin />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;