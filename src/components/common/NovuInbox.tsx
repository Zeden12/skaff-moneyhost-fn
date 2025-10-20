import React from 'react';
import { Inbox } from '@novu/react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const NovuInbox: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Use user ID as subscriber ID, only show inbox if user is authenticated
  const subscriberId = user?._id;

  // Novu Application Identifier - will be set via environment variable
  const applicationIdentifier = import.meta.env.VITE_NOVU_APP_ID;

  // Don't render if no application ID or no authenticated user
  if (!applicationIdentifier || !subscriberId) {
    return null;
  }

  const handleNotificationClick = (notification: any) => {
    // Handle notification click - you can customize this based on notification type
    console.log('Notification clicked:', notification);

    // Example: navigate based on notification type
    if (notification?.data?.actionUrl) {
      navigate(notification.data.actionUrl);
    }
  };

  return (
    <Inbox
      applicationIdentifier={applicationIdentifier}
      subscriberId={subscriberId}
      routerPush={(path: string) => navigate(path)}
      onNotificationClick={handleNotificationClick}
      appearance={{
        variables: {
          colorBackground: '#181c2f',
          colorForeground: '#ffffff',
          colorPrimary: '#0ea5e9',
        },
        elements: {
          bellIcon: {
            width: '28px',
            height: '28px',
          },
          button: {
            padding: '8px',
            borderRadius: '8px',
          },
          notificationList: {
            borderRadius: '8px',
          },
          popoverContent: {
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
          },
        },
      }}
    />
  );
};

export default NovuInbox;