import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Alert } from 'react-bootstrap';
import './RequestList.css';

const RequestList = () => {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState('');

  const fetchRequests = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/requests/all');
      setRequests(response.data);
    } catch (error) {
      setMessage('Error fetching requests');
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <Container className="mt-5 request-list">
      <h2 className="text-center mb-4">Help Requests</h2>
      {message && <Alert variant="danger" className="text-center">{message}</Alert>}
      <Row>
        {requests.length > 0 ? (
          requests.map((request) => (
            <Col md={6} lg={4} className="mb-4" key={request.id}>
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>{request.title}</Card.Title>
                  <Card.Text><strong>Posted By:</strong> {request.postedBy}</Card.Text>
                  <Card.Text><strong>Contact Information:</strong> {request.contactInformation}</Card.Text>
                  <Card.Text><strong>Description:</strong> {request.description}</Card.Text>
                  <Card.Text><strong>Emergency:</strong> {request.emergency ? 'Yes' : 'No'}</Card.Text>
                  <Card.Text><strong>Location:</strong> {request.location}</Card.Text>
                  <Card.Text><strong>Request Type:</strong> {request.requestType}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <Alert variant="info" className="text-center">No requests available.</Alert>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default RequestList;
