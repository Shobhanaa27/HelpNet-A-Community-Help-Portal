import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, Alert, Container } from 'react-bootstrap';

const ViewUsers = () => {
    const [users, setUsers] = useState([]);
    const [message, setMessage] = useState('');
    const adminId = 1;

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const deleteUser = async (userId) => {
        try {
            const response = await axios.delete(`http://localhost:8080/api/users/delete/${userId}`, {
                params: { requesterId: adminId }
            });
            setMessage(response.data);
            fetchUsers();
        } catch (error) {
            setMessage('Error deleting user');
            console.error('Error deleting user:', error);
        }
    };

    return (
       
        <Container className="mt-5 pt-5"> {/* Add pt-5 (padding top) to avoid content under navbar */}
            <h3 className="text-center mb-4">Users List</h3>
            {message && <Alert variant="info" className="text-center">{message}</Alert>}
            <Table striped bordered hover responsive className="text-center">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.username}</td>
                            <td>{user.role}</td>
                            <td>
                                <Button 
                                    variant="danger" 
                                    onClick={() => deleteUser(user.id)}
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

export default ViewUsers;
