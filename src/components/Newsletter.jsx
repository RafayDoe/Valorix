import { Container, Row, Col, Form, Button } from 'react-bootstrap';

export default function Newsletter() {
  return (
    <div
      className="py-5 text-center my-5 px-5"
      style={{
        background: "linear-gradient(135deg, #000000, #1f1f1f, #3b3b3b)",
        color: "#fff",
      }}
    >
      <Container className='py-5'>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: "2rem",
                letterSpacing: "1px",
                textShadow: "0 0 10px rgba(255,255,255,0.1)",
              }}
            >
              🚀 Join the Valorix Insider
            </h2>
            <p
              className="text-muted mb-4"
              style={{ fontSize: "1.1rem", color: "#cfcfcf" }}
            >
              Be the first to know about our latest crypto launches, exclusive updates, and special events.
            </p>
            <Form
              className="d-flex flex-column flex-sm-row justify-content-center"
              style={{ gap: "10px" }}
            >
              <Form.Control
                type="email"
                placeholder="Enter your email"
                className="px-3 py-3"
                style={{
                  backgroundColor: "#111",
                  border: "1px solid #555",
                  borderRadius: "8px",
                  color: "rgba(54, 182, 154, 0.79)",
                  boxShadow: "0 0 8px rgba(0, 255, 200, 0.2)",
                }}
              />
              <Button
                variant="light"
                className="px-4 fw-bold"
                style={{
                  borderRadius: "8px",
                  background: "linear-gradient(90deg, #424242ff, #e9e9e9ff)",
                  color: "#000",
                  border: "none",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => (e.target.style.opacity = "0.8")}
                onMouseOut={(e) => (e.target.style.opacity = "1")}
              >
                Subscribe
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
