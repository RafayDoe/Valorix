import { Container, Row, Col, Dropdown } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="py-5 bg-light">
      <Container>
        <Row className="align-items-start text-center text-md-start">
          <Col xs={12} md={3} className="mb-4 ps-lg-5">
            <h5 className="fw-bold">Valorix</h5>
          </Col>

          <Col xs={6} md={3} className="mb-4">
            <h6 className="text-muted small mb-2">Connect</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-dark text-decoration-none">Twitter</a></li>
              <li><a href="#" className="text-dark text-decoration-none">LinkedIn</a></li>
              <li><a href="#" className="text-dark text-decoration-none">Discord</a></li>
              <li><a href="#" className="text-dark text-decoration-none">YouTube</a></li>
            </ul>
          </Col>

          <Col xs={6} md={3} className="mb-4">
            <h6 className="text-muted small mb-2">Resources</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-dark text-decoration-none">Docs</a></li>
              <li><a href="#" className="text-dark text-decoration-none">Support</a></li>
              <li><a href="#" className="text-dark text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-dark text-decoration-none">Privacy Policy</a></li>
            </ul>
          </Col>

          <Col xs={6} md={2} className="mb-4">
            <h6 className="text-muted small mb-2">About</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-dark text-decoration-none">Our Story</a></li>
              <li><a href="#" className="text-dark text-decoration-none">Press</a></li>
              <li><a href="#" className="text-dark text-decoration-none">Investors</a></li>
            </ul>
          </Col>

          <Col xs={6} md={1} className="d-flex justify-content-center justify-content-md-end mb-4">
            <Dropdown>
              <Dropdown.Toggle variant="white" size="sm">
                USD
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>USD</Dropdown.Item>
                <Dropdown.Item>EUR</Dropdown.Item>
                <Dropdown.Item>PKR</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Col>
        </Row>

        <Row>
          <Col className="text-center mt-4">
            <small className="text-muted">
              © {new Date().getFullYear()} Valorix Holdings · Designed by <strong>Rafay</strong>
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
