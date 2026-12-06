// src/components/UserOptions.js
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Container, Row, Col, Card } from 'react-bootstrap';

const UserOptions = () => {
  const { username } = useParams(); // Retrieve username from URL
  const navigate = useNavigate();

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Row>
        <Col>
          <Card className="text-center p-4">
            <Card.Body>
              <h2>Welcome, {username}!</h2>
              <Button variant="primary" className="m-2 w-100" onClick={() => navigate('/requestform')}>
                Post Request
              </Button>
              <Button variant="secondary" className="m-2 w-100" onClick={() => navigate('/requestlist')}>
                View Help Requests
              </Button>
              <Button
                variant="info"
                className="m-2 w-100"
                onClick={() => navigate(`/userprofile/${username}`)} // Navigate with username
              >
                👤 User Profile
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default UserOptions;
