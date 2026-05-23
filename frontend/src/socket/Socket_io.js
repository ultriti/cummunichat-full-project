// socket/Socket_io.js
import { io } from 'socket.io-client';

const urls = [
  import.meta.env.VITE_BASE_URL,
  import.meta.env.VITE_BASE_URL_2,
  import.meta.env.VITE_BASE_URL_3,
];

let socket = null;

const connectSocket = async () => {
  for (let url of urls) {
    const tempSocket = io(url, {
      timeout: 2000,
      reconnectionAttempts: 1,
      transports: ['websocket'],
      query: {
        userId: localStorage.getItem('userId'),
      },
    });

    const success = await new Promise((resolve) => {
      tempSocket.on('connect', () => {
        console.log(`✅ Connected to ${url}`);
        resolve(true);
      });

      tempSocket.on('connect_error', (err) => {
        console.warn(`❌ Failed to connect to ${url}:`, err.message);
        tempSocket.disconnect();
        resolve(false);
      });

      setTimeout(() => resolve(false), 2500);
    });

    if (success) {
      socket = tempSocket;
      break;
    }
  }

  return socket;
};

// ✅ Export a getter function
export const getSocket = async () => {
  if (!socket) {
    socket = await connectSocket();
  }
  return socket;
};
