import { Container } from 'react-bootstrap';
import './Quote.css'

export default function Quote() {
    return (
        <div className="py-5 bg-light d-flex justify-content-center px-2">
            <Container className="text-center">
                <blockquote className="blockquote">
                    <p className="mb-4 my-5 px-5 fs-4 fw-semibold">
                        The future belongs to those who dare to build it.
                        We’re not just chasing opportunities — we’re creating them.
                    </p>
                </blockquote>
            </Container>
        </div>
    );
}
