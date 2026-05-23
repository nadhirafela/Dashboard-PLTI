import { io } from 'socket.io-client';

let socket = null;

const SOCKET_URL = 'http://localhost:5000';

export const initSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    socket.on('connect', () => {
      console.log('✅ Connected to server via Socket.IO');
    });

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from server');
    });

    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  }

  return socket;
};

export const getSocket = () => {
  if (!socket) {
    return initSocket();
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const onSensorData = (callback) => {
  const socket = getSocket();
  socket.on('sensor-data', callback);
};

export const onSystemResponse = (callback) => {
  const socket = getSocket();
  socket.on('system-response', callback);
};

export const sendControlCommand = (command) => {
  const socket = getSocket();
  socket.emit('control-command', command);
};

export const removeSensorDataListener = () => {
  const socket = getSocket();
  socket.off('sensor-data');
};

export const removeSystemResponseListener = () => {
  const socket = getSocket();
  socket.off('system-response');
};
