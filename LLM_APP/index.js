const express=require('express');
const app=express();
const main=require("./AiChat");
const cors = require("cors");
app.use(cors());
app.use(express.json());

app.post('/chat', async (req,res) => {
    try {
        console.log("BODY:", req.body);

        const answer = await main(req.body.message);

        console.log("ANSWER:", answer);

        res.send("GEMINI ANSWER:-"+answer);
    } catch(err) {
        console.log("ERROR:", err);
        res.status(500).send(err.message);
    }
});

app.listen(3000,()=>{
  console.log("listening at 3000")
})