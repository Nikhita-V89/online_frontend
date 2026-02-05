import "./App.css";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import UserDashboard from "./Components/UserDashboard";
import AdminDashboard from "./Components/AdminDashboard";
import AdminLogin from "./Components/AdminLogin";
import Category from "./Components/Category";
import Notification from "./Components/Notification";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Help from "./Components/Help";
import Concern from "./Components/Concern";
import UserNotification from "./Components/UserNotification";
import About from "./Components/About";
import Terms from "./Components/Terms";
import Privacy from "./Components/Privacy";
import Courses from "./Components/Courses";
import Phone from "./Components/Phone";
import Email from "./Components/Email";
import Address from "./Components/Address";
import Enrolledstd from "./Components/Enrolledstd";
import Signup from "./Components/Signup";
import Login  from "./Components/Login";
import Account from "./Components/Account";




function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserDashboard />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/category" element={<Category />} />
        <Route path="/Notification" element={<Notification />} />
        <Route path="/Header" element={<Header />} />
        <Route path="/Footer" element={<Footer />} />
        <Route path="/user/help" element={<Help />} />
        <Route path="/Help" element={<Help />} />
        <Route path="/user/notifications" element={<UserNotification />} />
        <Route path="/about" element={<About />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/phone" element={<Phone />} />
        <Route path="/email" element={<Email />} />
        <Route path="/address" element={<Address />} />
        <Route path="/concern" element={<Concern />} />
        <Route path="/enrolledstd" element={<Enrolledstd />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
  
        <Route path="/account" element={<Account />} />
        





      </Routes>
    </Router>
  );
}

export default App;