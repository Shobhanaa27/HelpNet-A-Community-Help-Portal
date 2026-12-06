import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './HelpRequestForm.css';
import './HelpRequestForm1.css';

const EditRequestForm = ({ requesterId }) => {
  const { id: requestId } = useParams(); // Fetching requestId from the URL
  const [formData, setFormData] = useState({
    contactInformation: '',
    description: '',
    emergency: '',
    location: '',
    requestType: '',
    title: '',
    postedBy: '',
  });
  const [message, setMessage] = useState('');
  const [usernames, setUsernames] = useState([]);

  useEffect(() => {
    // Fetch request details to populate form
    console.log('Request ID from URL:', requestId); // Log the requestId
  if (!requestId) {
    setMessage('Invalid request ID.');
    return;
  }

  // Proceed with the fetch request
  const fetchRequest = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/requests/${requestId}`);
      setFormData(response.data);
    } catch (error) {
      console.error('Error fetching request data:', error);
      setMessage(error.response?.data || 'Error fetching request data.');
    }
    };

    // Fetch all users to populate the "Posted By" dropdown
    const fetchUsernames = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/users');
        const usernames = response.data.map((user) => user.username);
        setUsernames(usernames);
      } catch (error) {
        console.error('Error fetching usernames:', error);
      }
    };

    fetchRequest();
    fetchUsernames();
  }, [requestId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:8080/api/requests/update/${requestId}?requesterId=${requesterId}`,
        formData,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      setMessage(response.data);
    } catch (error) {
      console.error('Error updating request:', error);
      setMessage(error.response?.data || 'Error updating request');
    }
  };

  return (
    <div className="help-request-form">
      <h2>Edit Help Request</h2>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          name="contactInformation"
          placeholder="Contact Information"
          value={formData.contactInformation}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>
        <select
          name="emergency"
          value={formData.emergency}
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            Select Emergency
          </option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="requestType"
          placeholder="Request Type"
          value={formData.requestType}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <label htmlFor="postedBy">Posted By:</label>
        <select
          name="postedBy"
          value={formData.postedBy}
          onChange={handleChange}
          required
        >
          <option value="">Select your username</option>
          {usernames.map((username) => (
            <option key={username} value={username}>
              {username}
            </option>
          ))}
        </select>
        <button type="submit">Update</button>
      </form>
      <p className="message">{message}</p>
    </div>
  );
};

export default EditRequestForm;
