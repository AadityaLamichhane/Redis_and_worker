import {createClient} from "redis"
import express from 'express'
const app = express();
app.use(express.json());
const client = createClient();
client.connect().then(()=>{
    console.log("You ar now connected to the client");
});
app.post("/submit",async (req,res)=>{
    // Subission in the data base ' 
    const {problemid , code , language , userId } = req.body; 
    await client.lPush("submission",JSON.stringify({problemid , code , language , userId })) 
    res.status(200).send("Submited the command ");

})
app.listen(3000);
