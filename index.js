const express = require('express')
const { MongoClient, ServerApiVersion } = require('mongodb');
require('dotenv').config()

const app = express()
const port = 3000
// PASS: "ySstUtpzvr4D5iK7" USER:"Medisite"




const uri = `mongodb+srv://${process.env.USER}:${process.env.PASS}@provider.q1lqcxb.mongodb.net/?retryWrites=true&w=majority&appName=Provider`

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
  
    await client.connect();
    
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    
    // await client.close();
  }
}
run().catch(console.dir);





app.get('/', (req, res) => {
  res.send('Medisite backend running')
})

app.listen(port, () => {
  console.log(`Medisite Running On ${port}`)
})
