import React from 'react'
import './App.css';
import Navbar from './components/Navbar/Navbar';
import MovieList from './components/MovieList/MovieList';

const App = () => {
  return (
     <div className='app'>
         <Navbar/>
         <MovieList type='popular' title= "popular" />
         <MovieList type='top_rated' title= "top_rated" />
         <MovieList type='upcoming' title= "upcoming" />
     </div>
  );   
};

export default App





