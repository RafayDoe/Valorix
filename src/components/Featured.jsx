import { Container, Row, Col, Card, Button } from 'react-bootstrap';

export default function Featured() {
  const projects = [
    {
      name: 'ValorChain',
      price: 'Coming Soon',
      img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      soldOut: false,
      desc: 'A next-gen Layer 1 blockchain with lightning speed.'
    },
    {
      name: 'ValorX Wallet',
      price: 'Launched',
      img: 'https://plus.unsplash.com/premium_photo-1676999224991-8f3d35dbde54?q=80&w=377&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      soldOut: false,
      desc: 'Secure, multi-chain wallet for the Web3-ecosystem.'
    },
    {
      name: 'Valorix Exchange',
      price: 'Beta Closed',
      img: 'https://images.unsplash.com/photo-1622760274068-a26adafc984f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      soldOut: true,
      desc: 'High-frequency crypto trading platform built for speed.'
    }
  ];

  return (
    <div className="py-5 text-light mt-5 d-none d-lg-block"
      style={{
        backgroundColor: '#575757ff'
      }}
    >
      <Container style={{ transform: 'translateX(50px)' }}>
        <Row className="align-items-start">
          <Col md={3} className="mb-4">
            <h3 className="fw-bold">Featured Projects</h3>
            <p className="text-light mt-3">
              Powering the future of crypto, Web3, and fintech.  
              Here are the flagship projects we're building to revolutionize the decentralized economy.
            </p>
            <Button variant='light' className='mt-3 py-2 px-1' href='#'>Explore Ecosystem</Button>
          </Col>

          <Col md={9}>
            <Row className="gy-4 justify-content-end gap-2">
              {projects.map((project, index) => (
                <Col key={index} xs={12} sm={6} lg="auto" className="d-flex justify-content-center">
                  <Card
                    className="border-0 bg-light text-light shadow-sm h-100 pb-4"
                    style={{ width: '260px' }}
                  >
                    <div style={{ position: 'relative' }}>
                      <Card.Img
                        src={project.img}
                        style={{
                          height: '180px',
                          objectFit: 'cover',
                          backgroundPosition: 'center',
                          borderRadius: '0px',
                          filter: project.soldOut ? 'grayscale(100%)' : 'none'
                        }}
                      />
                      {project.soldOut && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            background: 'red',
                            color: 'white',
                            fontSize: '12px',
                            borderRadius: '0px'
                          }}
                        >
                          Closed
                        </span>
                      )}
                    </div>
                    <Card.Body className="text-center">
                      <Card.Title className="fw-bold">{project.name}</Card.Title>
                      <Card.Text className="text-black small mb-2">{project.desc}</Card.Text>
                      <h6 className="fw-semibold">{project.price}</h6>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
