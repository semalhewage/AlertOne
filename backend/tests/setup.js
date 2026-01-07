const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;


beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);
});


afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});


afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});


jest.mock('../socket', () => ({
  getIO: jest.fn(() => ({
    emit: jest.fn()
  })),
  setIO: jest.fn()
}));


jest.mock('../controllers/logController', () => {
  const actual = jest.requireActual('../controllers/logController');
  return {
    ...actual,
    createLog: jest.fn(() => Promise.resolve({ _id: 'mock-log-id' }))
  };
});
