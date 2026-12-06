import React, { useState } from 'react';
import HelpRequestForm from './HelpRequestForm'; // Adjust the path if it's in a different directory

const UserDashboard = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <h1>Welcome to HelpNet</h1>
      <button onClick={() => setShowForm(true)}>Post Request</button>
      <button onClick={() => {/* Logic to view help requests */}}>View Help Requests</button>
      {showForm && <HelpRequestForm />}
    </div>
  );
};

export default UserDashboard;
