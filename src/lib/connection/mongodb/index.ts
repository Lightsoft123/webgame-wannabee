import { env } from '$env/dynamic/private';
import { MongoClient } from 'mongodb';

const uri = env.MONGODB_URI; // Store your connection string securely in a .env file

if (!uri) {
	throw new Error('MONGODB_URI is not defined in the environment variables');
}

const client = new MongoClient(uri);

const connectToMongo = async () => {
	try {
		await client.connect();
		console.log('Successfully connected to MongoDB');
		// You can start performing database operations here
	} catch (error) {
		console.error('Error connecting to MongoDB:', error);
	}
};

export default connectToMongo;
