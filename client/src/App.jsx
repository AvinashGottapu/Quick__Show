import React, { use } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import SeatLayout from './pages/SeatLayout'
import Favorite from './pages/Favorite'
import Footer from './components/Footer'
import MyBookings from './pages/MyBookings'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './pages/admin/Layout'
import Dashboard from './pages/admin/Dashboard'
import Addshows from './pages/admin/AddShows'
import ListShows from './pages/admin/ListShows'
import ListBookings from './pages/admin/ListBookings'
import { useAppContext } from './context/AppContext'
import { SignIn } from '@clerk/clerk-react'
import Loading from './components/Loading'

import Theaters from './pages/Theaters'
import Releases from './pages/Releases'
import ReleaseDetails from './pages/ReleaseDetails'
import TheaterShows from './pages/TheaterShows'

const App = () => {

  const isAdminRoute = useLocation().pathname.startsWith('/admin');

  const { user } = useAppContext()

  return (
    <>
      <Toaster />
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/releases' element={<Releases />} />
        <Route path='/releases/:id' element={<ReleaseDetails />} />
        <Route path='/theaters' element={<Theaters />} />
        <Route path='/my-bookings' element={<MyBookings />} />
        <Route path='/loading/:nextUrl' element={<Loading />} />
        <Route path='/movies/:id' element={<MovieDetails />} />
        <Route path='/movies/:id/:date' element={<SeatLayout />} />
        <Route path='/favorite' element={<Favorite />} />
        <Route path='/theater-shows/:city' element={<TheaterShows />} />
        <Route path='/admin/*' element={user ? <Layout /> : (
          <div className='min-h-screen flex justify-center items-center'>
            <SignIn fallbackRedirectUrl={'/admin'} />
          </div>
        )}>
          {/* Admin nested routes can be defined here */}
          <Route index element={<Dashboard />} />
          <Route path='add-shows' element={<Addshows />} />
          <Route path='list-shows' element={<ListShows />} />
          <Route path='list-bookings' element={<ListBookings />} />
        </Route>

      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  )
}

export default App
