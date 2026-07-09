import React from "react";
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Patients from "./Components/Patients";

const App = () => {
  return (
    <BrowserRouter>
      {/* ── Top Navigation ── */}
      <Navbar fluid rounded>
        {/* Logo / brand */}
        <NavbarBrand>
          <span className="self-center whitespace-nowrap text-xl font-semibold">
            Tech.Care
          </span>
        </NavbarBrand>

        {/* Doctor avatar + dropdown (right side) */}
        <div className="flex md:order-2">
          <Dropdown
            arrowIcon={false}
            inline
            label={<Avatar placeholderInitials="JS" rounded />}
          >
            <DropdownHeader>
              {/* These would come from a /me endpoint in a real app */}
              <span className="block text-sm font-medium">Dr. Jose Simmons</span>
              <span className="block truncate text-sm text-gray-400">
                General Practitioner
              </span>
            </DropdownHeader>
            <DropdownItem>Settings</DropdownItem>
            <DropdownDivider />
            <DropdownItem>Sign out</DropdownItem>
          </Dropdown>

          <NavbarToggle />
        </div>

        {/* Nav links */}
        <NavbarCollapse>
          <NavbarLink href="#">Overview</NavbarLink>
          {/* Use Link from react-router-dom for the Patients route */}
          <NavbarLink as={Link} to="/patients">
            Patients
          </NavbarLink>
          <NavbarLink href="#">Schedule</NavbarLink>
          <NavbarLink href="#">Message</NavbarLink>
          <NavbarLink href="#">Transactions</NavbarLink>
        </NavbarCollapse>
      </Navbar>

      {/* ── Routes ── */}
      <Routes>
        {/* Default route also shows Patients so the page isn't blank on load */}
        <Route path="/"         element={<Patients />} />
        <Route path="/patients" element={<Patients />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
