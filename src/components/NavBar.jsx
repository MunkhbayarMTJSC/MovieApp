import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { MenuIcon, SearchIcon, TicketPlus, XIcon } from "lucide-react";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

const NavBar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const toggleMenu = () => {
    scrollTo(0, 0);
    setIsOpen(!isOpen);
  };
  const { user } = useUser();
  const { openSignIn } = useClerk();

  const navigate = useNavigate();
  return (
    <div className="fixed top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5">
      {/* Logo Section */}
      <Link to="/" className="max-md:flex-1">
        <img src={assets.logo} alt="Logo" className="w-36 h-auto" />
      </Link>
      {/* Menu and Actions Section */}
      <div
        className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-50 flex flex-col md:flex-row items-center max-md:justify-center gap-8 md:px-8 py-3 max-md:h-screen md:rounded-full backdrop-blur bg-black/70 md:bg-white/10 md:border border-gray-300/20 overflow-hidden transition-[width] duration-300 ${
          isOpen ? "max-md:w-full" : "max-md:w-0 md:w-auto"
        }`}
      >
        <XIcon
          onClick={toggleMenu}
          className="md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer"
        />
        <Link
          onClick={toggleMenu}
          to="/"
          className="md:min-w-0 md:flex-auto md:truncate"
        >
          Home
        </Link>
        <Link
          onClick={toggleMenu}
          to="/movies"
          className="md:min-w-0 md:flex-auto md:truncate"
        >
          Movies
        </Link>
        <Link
          onClick={toggleMenu}
          to="/theaters"
          className="md:min-w-0 md:flex-auto md:truncate"
        >
          Theaters
        </Link>
        <Link
          onClick={toggleMenu}
          to="/releases"
          className="md:min-w-0 md:flex-auto md:truncate"
        >
          Releases
        </Link>
        <Link
          onClick={toggleMenu}
          to="/favorites"
          className="md:min-w-0 md:flex-auto md:truncate"
        >
          Favorites
        </Link>
      </div>
      {/* Search and Login Section */}
      <div className="flex items-center gap-8">
        <SearchIcon className="max-md:hidden w-6 h-6 cursor-pointer" />
        {user ? (
          <UserButton>
            <UserButton.MenuItems>
              <UserButton.Action
                label="My Booking"
                labelIcon={<TicketPlus width={15} />}
                onClick={() => {
                  navigate("/my-bookings");
                }}
              />
              <UserButton.Action label="Favorites" />
              <UserButton.Action label="Settings" />
              <UserButton.SignOutButton />
            </UserButton.MenuItems>
          </UserButton>
        ) : (
          <button
            onClick={() => openSignIn()}
            className="px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer"
          >
            Login
          </button>
        )}
      </div>
      <MenuIcon
        onClick={toggleMenu}
        className="max-md:ml-4 md:hidden w-8 h-8 cursor-pointer"
      />
    </div>
  );
};

export default NavBar;
