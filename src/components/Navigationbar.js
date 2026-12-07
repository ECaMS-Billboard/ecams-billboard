import React from 'react';
import { Link } from 'react-router-dom';

export default function Navigationbar({ searchTerm, setSearchTerm }) {
  return (
    // <header className="w-full sticky top-0 z-50 bg-black shadow-lg"> 
    //   <div className="bg-black flex items-center justify-center py-2">
    // ** Note: I edited the header, so when the holidays are over, delete the header below and un-comment the header and div above to return to the default home screen
    <header className='w-full sticky top-0 z-50 flex items-center justify-center py-2 bg-repeat-x bg-center'
      style={{backgroundImage: "url('/holiday/RedSnowflakeBanner.jpg')",
        backgroundSize: "auto 100%",
      }}>
        <Link to="/">
          <img src="lewis_logo.png" alt="home" className="w-8 h-8" />
        </Link>

        {/* 🔍 ONLY ADDITION: search bar */}
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="ml-4 px-2 py-1 bg-white rounded" 
          // NOTE: i edited the icon for visability with the red banner, so remove just "bg-white" when the holidays are over
        />
    </header>
    //   </div>
    // </header>
  );
}