import { Container, Row, Col, Card } from 'react-bootstrap';

export default function Articles() {
  const articles = [
    {
      edition: 'Edition 201',
      title: 'Building decentralized systems that actually scale',
      author: 'Ayaan Qureshi',
      img: 'https://plus.unsplash.com/premium_photo-1669652639337-c513cc42ead6?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      edition: 'Edition 202',
      title: 'How to launch a Web3 project without VC funding',
      author: 'Jesse Rowe',
      img: 'https://plus.unsplash.com/premium_photo-1750360906456-b28d130fa7f8?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    }
  ];

  return (
    <div className="py-5 px-5 bg-white d-flex justify-content-center mt-5">
      <Container>
        <Row className="gy-5">
          {articles.map((article, index) => (
            <Col md={6} key={index} className='gap-4'>
              <Card className="border-0">
                <div style={{ position: 'relative', cursor: 'pointer'}}>
                  <Card.Img
                    src={article.img}
                    alt={article.title}
                    style={{ height: '300px', objectFit: 'cover', borderRadius: '0px' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '10px',
                      left: '10px',
                      background: 'white',
                      padding: '4px 8px',
                      fontSize: '13px',
                      fontWeight: '500'
                    }}
                  >
                    &nbsp;Written by <span style={{ color: '#000000ff' }}>{article.author}&nbsp;</span>
                  </div>
                </div>
                <Card.Body className="px-0">
                  <small className="text-muted mt-2">{article.edition}</small>
                  <Card.Title className="mt-2" style={{ fontSize: '1rem' }}>
                    {article.title}
                  </Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
