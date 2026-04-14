import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contacts from './pages/Contacts';
import './App.css'

const App = () => {
    return (
        <div>
            <nav className='pagePage'>
                <Link to="/" className='homeHome'>Главная</Link>
                <Link to="/about" className='aboutAbout'>О нас</Link>
                <Link to="/contacts" className='contactsContacts'>Контакты</Link>
            </nav>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contacts" element={<Contacts />} />
                </Routes>

        </div>
    );
};

export default App;