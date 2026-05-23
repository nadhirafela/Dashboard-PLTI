import { getCurrentData } from './dataSimulator.js';

function setupSocketIO(io) {
  io.on('connection', (socket) => {
    console.log(`👤 Client connected: ${socket.id}`);

    // Send current data when client connects
    socket.emit('sensor-data', getCurrentData());

    // Handle control commands from client
    socket.on('control-command', (command) => {
      console.log(`🎮 Control command received:`, command);

      switch (command.action) {
        case 'START_SYSTEM':
          io.emit('system-response', {
            success: true,
            message: 'System started successfully',
            action: command.action
          });
          break;

        case 'STOP_SYSTEM':
          io.emit('system-response', {
            success: true,
            message: 'System stopped successfully',
            action: command.action
          });
          break;

        case 'EMERGENCY_SHUTDOWN':
          io.emit('system-response', {
            success: true,
            message: 'Emergency shutdown initiated',
            action: command.action
          });
          break;

        default:
          socket.emit('system-response', {
            success: false,
            message: 'Unknown command'
          });
      }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`👤 Client disconnected: ${socket.id}`);
    });
  });
}

export { setupSocketIO };
