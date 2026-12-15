const dns = require('dns');
const mongoose = require('mongoose');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const uri = 'mongodb+srv://omarmagdy006_db_user:4H1h3FUfnPNHAxOh@cluster0.x8ipdxa.mongodb.net';

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log(`Successful Connection to MongoDB`);
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();
