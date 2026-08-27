import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home'; import EventDetails from './pages/EventDetails'; import Auth from './pages/Auth'; import Registrations from './pages/Registrations'; import Admin from './pages/Admin';
import { useAuth } from './context/AuthContext';
function Guard({ children, role }) { const { user } = useAuth(); if (!user) return <Navigate to="/login" />; return role && user.role !== role ? <Navigate to="/" /> : children; }
export default function App() { return <><Navbar/><main><Routes><Route path="/" element={<Home/>}/><Route path="/events/:id" element={<EventDetails/>}/><Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth signup/>}/><Route path="/registrations" element={<Guard role="student"><Registrations/></Guard>}/><Route path="/admin" element={<Guard role="admin"><Admin/></Guard>}/></Routes></main><footer className="container py-5 text-muted small">campusly / made for curious campus communities</footer></>; }
