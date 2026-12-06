import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Container, Button, Alert, Card } from 'react-bootstrap';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [requests, setRequests] = useState([]);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchUsers();
        fetchRequests();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/users');
            setUsers(response.data);
        } catch (error) {
            setMessage('Error fetching users');
        }
    };

    const fetchRequests = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/requests/all');
            setRequests(response.data);
        } catch (error) {
            setMessage('Error fetching requests');
        }
    };

    return (
        <Container className="mt-3 text-center">
            <h2 className="mb-4">Admin Dashboard</h2>
            {message && <Alert variant="danger">{message}</Alert>}
            <Card className="p-4">
                <h3>Welcome, Admin!</h3>
                <div className="d-flex flex-column align-items-center mt-3">
                    <Button
                        variant="primary"
                        className="mb-3 w-50"
                        onClick={() => navigate('/requestform')}
                    >
                        Post Request
                    </Button>
                    <Button
                        variant="success"
                        className="mb-3 w-50"
                        onClick={() => navigate('/requestlist')}
                    >
                        View Help Requests
                    </Button>
                    <Button
                        variant="info"
                        className="mb-3 w-50"
                        onClick={() => navigate('/viewusers')}
                    >
                        View Users
                    </Button>
                    <Button
                        variant="warning"
                        className="mb-3 w-50"
                        onClick={() => navigate('/viewrequests')}
                    >
                        View for Deleting Help Requests
                    </Button>
                </div>
            </Card>
        </Container>
    );
};

export default AdminDashboard;
