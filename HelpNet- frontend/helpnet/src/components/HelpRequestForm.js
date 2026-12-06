import React, { useState, useEffect} from 'react';
import axios from 'axios';
import './HelpRequestForm.css';
import './HelpRequestForm1.css';

const HelpRequestForm = () => {
    
  const [formData, setFormData] = useState({
    contactInformation: '',
    description: '',
    emergency: '',
    location: '',
    requestType: '',
    title: '',
    postedBy:'',
  });
  const [message, setMessage] = useState('');
  const [usernames, setUsernames] = useState([]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log("Submitting request:", formData); // Log formData before sending
  
    try {
      const response = await axios.post('http://localhost:8080/api/requests/add', formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
  
      // Assuming your backend sends back the created request
      setMessage(`Request posted successfully! Title: ${response.data.title}`);
      
      // Clear form data after submission
      setFormData({
        contactInformation: '',
        description: '',
        emergency: '',
        location: '',
        requestType: '',
        title: '',
        postedBy:'',
      });
    } catch (error) {
      console.error('Error posting request:', error); // Log the error response for better debugging
      setMessage(error.response?.data?.message || 'Error posting request');
    }
  };


  useEffect(() => {
    // Fetch all users and extract usernames
    fetchUsernames();
}, []);

const fetchUsernames = async () => {
    try {
        const response = await axios.get('http://localhost:8080/api/users'); // Existing endpoint
        const usernames = response.data.map((user) => user.username); // Extract usernames
        setUsernames(usernames);
    } catch (error) {
        console.error("Error fetching usernames:", error);
    }
};
  

  return (
    <div className="help-request-form">
      <h2>Post Help Request</h2>
      <form onSubmit={handleSubmit}>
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
    <option value="" disabled>Select Emergency</option>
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
                placeholder="Your Name please.."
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
        <button type="submit">Submit Request</button>
      </form>
      <p className="message">{message}</p>
    </div>
  );
};

export default HelpRequestForm;
