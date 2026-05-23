// Dummy data generator for PLTU monitoring
let currentData = {
  powerOutput: 500,
  boilerTemp: 350,
  steamPressure: 150,
  turbineSpeed: 3000,
  generatorVoltage: 20,
  coalFlowRate: 45,
  waterLevel: 75,
  systemStatus: 'Normal',
  timestamp: new Date().toISOString()
};

function generateRandomVariation(baseValue, variance = 0.05) {
  const variation = baseValue * variance * (Math.random() - 0.5) * 2;
  return Math.max(0, baseValue + variation);
}

function generateSensorData() {
  // Simulate realistic variations in sensor data
  const newData = {
    timestamp: new Date().toISOString(),
    powerOutput: parseFloat(generateRandomVariation(500, 0.15).toFixed(2)),
    boilerTemp: parseFloat(generateRandomVariation(350, 0.08).toFixed(2)),
    steamPressure: parseFloat(generateRandomVariation(150, 0.12).toFixed(2)),
    turbineSpeed: parseFloat(generateRandomVariation(3000, 0.1).toFixed(2)),
    generatorVoltage: parseFloat(generateRandomVariation(20, 0.06).toFixed(2)),
    coalFlowRate: parseFloat(generateRandomVariation(45, 0.2).toFixed(2)),
    waterLevel: parseFloat(generateRandomVariation(75, 0.08).toFixed(2)),
    systemStatus: getSystemStatus()
  };

  currentData = newData;
  return newData;
}

function getSystemStatus() {
  // Determine status based on sensor values
  const { powerOutput, boilerTemp, steamPressure, waterLevel } = currentData;

  if (
    powerOutput < 400 ||
    boilerTemp > 380 ||
    steamPressure > 160 ||
    waterLevel < 50
  ) {
    return 'Danger';
  }

  if (
    powerOutput < 450 ||
    boilerTemp > 360 ||
    steamPressure > 155 ||
    waterLevel < 60
  ) {
    return 'Warning';
  }

  return 'Normal';
}

function startDataSimulator(io) {
  // Send data every 2 seconds
  setInterval(() => {
    const sensorData = generateSensorData();
    io.emit('sensor-data', sensorData);
    console.log('📡 Sensor data sent:', sensorData);
  }, 2000);

  console.log('🔄 Data simulator started - sending data every 2 seconds');
}

function getCurrentData() {
  return currentData;
}

export {
  startDataSimulator,
  generateSensorData,
  getCurrentData
};
