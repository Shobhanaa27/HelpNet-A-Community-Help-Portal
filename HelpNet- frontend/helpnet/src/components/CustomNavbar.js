import React from 'react';
import { Navbar, Container } from 'react-bootstrap'; // Import Bootstrap components

const CustomNavbar = () => {
    return (
        <Navbar bg="dark" variant="dark" expand="lg" fixed="top" className="p-1">
            <Container>
                <Navbar.Brand href="/" className="mx-auto"> {/* Center the brand */}
                    <h1>HelpNet - Community Help Portal</h1>
                </Navbar.Brand>
            </Container>
        </Navbar>
    );
};

export default CustomNavbar;
