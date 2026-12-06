import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, Alert, Container } from 'react-bootstrap';

const ViewRequests = () => {
    const [requests, setRequests] = useState([]);
    const [message, setMessage] = useState('');
    const adminId = 1; // Replace this with the actual admin ID

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/requests/all');
            setRequests(response.data);
        } catch (error) {
            console.error('Error fetching requests:', error);
        }
    };

    const deleteRequest = async (requestId) => {
        try {
            const response = await axios.delete(`http://localhost:8080/api/requests/delete/${requestId}`, {
                params: { requesterId: adminId }
            });
            setMessage(response.data);
            fetchRequests();
        } catch (error) {
            setMessage('Error deleting request');
            console.error('Error deleting request:', error);
        }
    };

    return (
       
            <Container className="mt-5 pt-5"> {/* Add pt-5 (padding top) to avoid content under navbar */}
      
            <h3 className="text-center mb-4">View Help Requests</h3>
            {message && <Alert variant="info" className="text-center">{message}</Alert>}
            <Table striped bordered hover responsive className="text-center">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Location</th>
                        <th>Request Type</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {requests.map((request) => (
                        <tr key={request.id}>
                            <td>{request.id}</td>
                            <td>{request.title}</td>
                            <td>{request.description}</td>
                            <td>{request.location}</td>
                            <td>{request.requestType}</td>
                            <td>
                                <Button 
                                    variant="danger" 
                                    onClick={() => deleteRequest(request.id)}
                                    size="sm"
                                >
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default ViewRequests;
