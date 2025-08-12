import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './components/auth/Register';
import Login from './components/auth/Login'
import Feed from './components/community/Feed'
import Dashboard from './components/admin/Dashboard';
import Moderation from './components/admin/Moderation';
import CreateEvent from './components/events/CreateEvent';
import ListEvents from './components/events/ListEvents';
import OfferHelp from './components/help/OfferHelp';
import RequestHelp from './components/help/RequestHelp';
import MarketplaceList from './components/marketplace/MarketplaceList';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path='/community/feed' element={<Feed />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/moderation" element={<Moderation />} />
        <Route path="/events/create" element={<CreateEvent />} />
        <Route path="/events/list" element={<ListEvents />} />
        <Route path="/help/offer" element={<OfferHelp />} />
        <Route path="/help/request" element={<RequestHelp />} />
        <Route path="/marketplace/list" element={<MarketplaceList />} />
        
        {/* Add more routes for other pages/components here */}
      </Routes>
    </Router>
  );
}

export default App;
