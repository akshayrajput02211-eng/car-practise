const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://mishrajeekagyan_db_user:U0aSBJdeMGe2Wvj3@cluster0.osrlrbr.mongodb.net/car-ecommerce?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db("car-ecommerce");
    const users = await db.collection("users").find().toArray();
    console.log("Total users:", users.length);
    console.log(users);
  } finally {
    await client.close();
  }
}
run().catch(console.dir);