import express from "express";
import cors from "cors";

const app = express(); //การใช้middleware ต้องเกิดหลังจากนี้และเกิดก่อนroute

//บอกว่า url ของfrontendไหนบ้างที่สามารถติดต่อมายัง backendนี้ได้ มาดึงapi
const corsOptions = {
    origin: ['http://localhost:5173']
}
app.use(cors());


app.use(express.json()); //.use คือติดตั้งmiddle ware
const port = 3000;

app.get("/", (req, res) => {
    res.send("Hello React, I am ur server!"); //sendเป็น built in function ใน res
    // console.log(req);
    console.log(res);
})



//route(endpoint เส้น api) to handle post request
let members = []

    app.post("/members", (req, res) =>{
        const { name, lastname, position } = req.body;

        const newMember = {
            id: String(members.length + 1),
            name: name,
            lastname: lastname,
            position: position
        }

        members.push(newMember);
        res.status(201).json(newMember);

        // console.log(req);
        // console.log(res);
    }
    );



//route get request read member
    app.get("/members", (req, res) => {
        res.status(200).json(members);
        // console.log(req);
        // console.log(res);
    })


    
// delete route
    app.delete("/members/:id", (req, res) => {
        const memberId = req.params.id;
       
        
        const memberIndex = members.findIndex(member => member.id === memberId); //เช็คว่ามีidเดียวกันหรือไม่ มีหริอไมท่มีmember
        res.status(200).json(members);

        if(memberIndex !== -1) {
            members.splice(memberIndex, 1);
            res.status(200).send(`Member with ID ${memberId} deleted.`);
        } else {
            res.status(404).send(`Member with ID ${memberId} not found.`);
        }
         console.log(req.params);
    })

    // route put request การอัพเดทให้idนั้นๆ
    app.put("/members/:id", (req, res) => {
        const memberId = req.params.id
        const { name, lastname, position } = req.body;
        const member = members.find(member => member.id === memberId);

        if(member) {
            if(name !== undefined) {
                member.name = name;
            }
            if(lastname !== undefined) {
                member.lastname = lastname;
            }
            if(position !== undefined) {
                member.position = position;
            }
            res.status(200).json(member);
        } else {
            res.status(404).send(`Member with ID ${memberId} not found.`);
            }

    })


    app.listen(port, () => {
        console.log(`Example app listening on port ${port}!`);

    })


    