import { Container, Row, Col, Button } from 'react-bootstrap';
import Image from '../assets/hero.jpg'
import './Hero.css'
import { width } from '@fortawesome/free-solid-svg-icons/fa0';

export default function Hero() {
  return (
    <div className="bg-light" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <Container fluid>
        <Row className="align-items-center">
          
          <Col md={6} className='p-3 ps-5'>
            <h1 className="display-4 fw-bold">
              Build Your <span style={{ color: '#0d6efd' }}>Future</span> Today
            </h1>
            <p className="lead text-muted mt-3">
              Valorix is a multi billion dollar investment firm, tap the button to learn more.
            </p>
            <Button variant="primary" size="lg" className="mt-3 py-2 px-3">
              Learn More
            </Button>
          </Col>
          
          <Col md={6} className="text-center my-5">
            <img
              src={Image}
              alt="Hero Illustration"
              className="img-fluid"
              style={{
                maxWidth: '500px'
              }}
            />
          </Col>
          
        </Row>
      </Container>
    </div>
  );
}
