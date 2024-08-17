import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const options = {
  useUnifiedTopology: true,
  useNewUrlParser: true,
};

let client;
/** @type {Promise<MongoClient>} */
let clientPromise;

if (!process.env.MONGODB_URI) {
  throw new Error('Please add MONGODB_URI to your .env file');
}

client = new MongoClient(uri, options);
clientPromise = client.connect();

export default clientPromise;
