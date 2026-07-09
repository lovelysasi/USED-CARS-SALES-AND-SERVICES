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

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Patients from "./Components/Patients";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar fluid rounded>
        <NavbarBrand>
          <span className="self-center whitespace-nowrap text-xl font-semibold">
            FITCARE
          </span>
        </NavbarBrand>

        <div className="flex md:order-2">
          <Dropdown
            arrowIcon={false}
            inline
            label={<Avatar placeholderInitials="SK" rounded />}
          >
            <DropdownHeader>
              <span className="block text-sm">Sasikumar</span>
              <span className="block truncate text-sm font-medium">
                fitcare@gmail.com
              </span>
            </DropdownHeader>

            <DropdownItem>Earnings</DropdownItem>
            <DropdownDivider />
            <DropdownItem>Sign out</DropdownItem>
          </Dropdown>

          <NavbarToggle />
        </div>

        <NavbarCollapse>
          <NavbarLink as={Link} to="/patients">
            PATIENTS
          </NavbarLink>

          <NavbarLink href="#">OVERVIEW</NavbarLink>
          <NavbarLink href="#">SERVICES</NavbarLink>
          <NavbarLink href="#">BILLS</NavbarLink>
          <NavbarLink href="#">SCHEDULE</NavbarLink>
        </NavbarCollapse>
      </Navbar>

      <Routes>
       

        <Route path="/patients" element={<Patients />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;