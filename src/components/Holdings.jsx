import { Container, Row, Col, Card } from 'react-bootstrap';

export default function Holdings() {
  const cards = [
    {
      title: 'Crypto',
      img: 'https://images.unsplash.com/photo-1621504450181-5d356f61d307?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      title: 'Real Estate',
      img: 'https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      title: 'Forex',
      img: 'https://plus.unsplash.com/premium_photo-1681487769650-a0c3fbaed85a?q=80&w=1255&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      title: 'Motors',
      img: 'https://images.unsplash.com/photo-1659339129413-19447145392e?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
  ];

  return (
    <div className="py-5 bg-white d-flex justify-content-center align-items-center">
      <Container>
        <h2 className="text-center mb-5 fw-bold">Holdings</h2>
        <Row className="gy-4 justify-content-center">
          {cards.map((card, index) => (
            <Col key={index} xs={12} sm={6} lg={3} className="d-flex justify-content-center my-5">
              <Card className="h-100 border-0 shadow-sm" style={{ width: '100%', maxWidth: '250px' }}>
                <Card.Img
                  variant="top"
                  src={card.img}
                  style={{
                    height: '300px',
                    objectFit: 'cover',
                    borderRadius: '0px' 
                  }}
                />
                <Card.Body className="text-center">
                  <Card.Title className="fw-bold mt-2">{card.title}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
