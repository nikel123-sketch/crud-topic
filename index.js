const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

// madilware--
app.use(cors());
app.use(express.json());

// start--------
app.get("/", (req, res) => {
  res.send("md nikel ali");
});


// mongodb setup---------------
// curd-topic
// mZ4VOzjJAusZrtfG
const uri =
  "mongodb+srv://curd-topic:mZ4VOzjJAusZrtfG@cluster0.jquttsn.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});


// function------------
async function run() {
    

    try{
        await client.connect()
        // database----
        const CURDdb = client.db("CURDdb");
        const mycoll = CURDdb.collection("products");
        // -------------------------------------------
        // get---
        app.get("/products", async (req, res) => {
          const cursor = mycoll.find();
          const users = await cursor.toArray();
          res.send(users);
        });

        // post---
        app.post("/products", async (req, res) => {
          const user = req.body;
          const result = await mycoll.insertOne(user);
          res.send(result);
        });

        // delete----
        app.delete(`/products/:id`, async (req, res) => {
          const id = req.params.id;
          const query = { _id: new ObjectId(id) };
          const result = await mycoll.deleteOne(query);
          res.send(result);
        });

        // update or edit or pacth--
        app.patch(`/products/:id`, async (req, res) => {
          const id = req.params.id;
          const user = req.body;
          const query = { _id: new ObjectId(id) };
          const updateuser = {
            $set: user,
          };
          const result = await mycoll.updateOne(query, updateuser);
          res.send(result);
        });



        await client.db('admin').command({ping:1});
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally{

    }
}
run().catch(console.dir)


app.listen(port, () => {
  console.log(`this is port is${port}`);
});
