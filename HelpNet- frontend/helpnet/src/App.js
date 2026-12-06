import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import HelpRequestForm from './components/HelpRequestForm';
import RequestList from './components/RequestList';
import UserOptions from './components/UserOptions';
import AdminDashboard from './components/AdminDashboard';
import ViewUsers from './components/ViewUsers';
import ViewRequests from './components/ViewRequests';
import Navbar from './components/CustomNavbar'; 
import UserProfile from './components/UserProfile';
import IntroPage from './components/IntroPage';
import EditRequestForm from './components/EditRequestForm';


function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* Navbar will be visible on all routes */}
      <Routes>
      <Route path="/intro" element={<IntroPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/requestform" element={<HelpRequestForm />} />
        <Route path="/requestlist" element={<RequestList />} />
        <Route path="/useroptions/:username" element={<UserOptions />} /> 
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/viewusers" element={<ViewUsers />} />
        <Route path="/viewrequests" element={<ViewRequests />} />
        <Route path="/userprofile/:username" element={<UserProfile />} />
        <Route path="/editform/:id" element={<EditRequestForm />} />


       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
