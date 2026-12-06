import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Table, Button, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const UserProfile = () => {
    const { username } = useParams(); // Get username from URL parameter
    const { id } = useParams(); // Get the 'id' from the URL
    const [requests, setRequests] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchUserRequests();
    }, []);

    const fetchUserRequests = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/requests/user/${username}`);
            setRequests(response.data);
        } catch (error) {
            console.error('Error fetching requests:', error);
        }
    };

    const handleEdit = (id) => {
        // Handle navigation to the edit page or show an edit form
        console.log(`Edit request with ID: ${id}`);
        // Navigate to the edit page with the specific ID
        navigate(`/editform/${id}`);
    };
    

    return (
        <div className="container mt-5">
            
            <Container className="mt-5 pt-5"> {/* Add pt-5 (padding top) to avoid content under navbar */}
            <h2>User Profile - {username}</h2>
            <h3>Your Requests:</h3>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Request ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Emergency</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {requests.map((request) => (
                        <tr key={request.id}>
                            <td>{request.id}</td>
                            <td>{request.title}</td>
                            <td>{request.description}</td>
                            <td>{request.emergency ? 'Yes' : 'No'}</td>
                            <td>
                                <Button variant="primary" onClick={() => handleEdit(request.id)}>
                                    Edit
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
            </Container>
        </div>
    );
};

export default UserProfile;
