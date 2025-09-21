import React from 'react';
import { useSelector } from 'react-redux';

export default function Profile() {
  const user = useSelector((state: any) => state.user);

  return (
    <div>
      <h2>Profile</h2>
      <p>ID: {user.id}</p>
      <p>User Name: {user.userName}</p>
      <p>Gender: {user.gender}</p>
      <p>Date of Birth: {user.dateBirth}</p>
      <p>Address: {user.address}</p>
    </div>
  );
}
