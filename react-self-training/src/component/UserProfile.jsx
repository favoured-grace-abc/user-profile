import React from 'react'
import { useState } from 'react'



function UserProfile() {
  const [isOnline, setIsOnline] = useState(false);
  const [notifications, setNotifications] = useState(0);
    const toggleOnlineStatus = () => {
    setIsOnline(!isOnline);
  };

  const incrementNotifications = () => {
    setNotifications(notifications + 1);
  };

  return (
    <>
    <div className='flex flex-col items-center justify-center gap-8 py-8'>
      <button className='bg-green-500 text-white py-2 px-4 rounded-lg' onClick={toggleOnlineStatus}>
        {isOnline ? 'Offline' : 'Online'}
      </button>
      <p className='bg-red-600 text-2xl rounded-lg py-2 px-4'>Notifications: {notifications}</p>
      <button className='bg-blue-500 text-white py-2 px-4 rounded-lg' onClick={incrementNotifications}>
        Increment 
      </button>
    </div>  
    
  {/* // The rest of the component logic */}


</>
  );
}


export default UserProfile;