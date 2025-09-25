import 'bootstrap/dist/css/bootstrap.min.css';
import './Navbar.css';
import { Container, Navbar as RBNavbar, Nav, Button } from 'react-bootstrap';

export default function NavbarComponent() {
  return (
    <RBNavbar expand="lg" bg="light" variant="light" sticky="top" className="py-3 px-5 mt-2">
      <Container fluid>
        <RBNavbar.Brand href="/" className="fw-bold text-black fs-5">
          Valorix
        </RBNavbar.Brand>


        <RBNavbar.Collapse id="main-navbar">
          <Nav className="mx-auto gap-3">
            <Nav.Link href="/About" className="text-black ">About Us</Nav.Link>
            <Nav.Link href="/Holdings" className="text-black">Holdings</Nav.Link>
            <Nav.Link href="/contact" className="text-black">Contact</Nav.Link>
          </Nav>
        </RBNavbar.Collapse>
        <RBNavbar.Toggle aria-controls="main-navbar" />
      </Container>
    </RBNavbar>
  );
}
