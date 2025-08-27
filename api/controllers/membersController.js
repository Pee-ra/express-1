import { Member } from "../../models/Member.js";

export const getMembers = async (req, res, next) => {

    try {
        const members = await Member.find();
        res.status(200).json({
            error: false,
            members: members,
            message: "note fetched successfully"
        })
    } catch (err) {
        next(err)
    }
}

export const createMember = async (req, res, next) => {
    const { name, lastname, position } = req.body
    try {
        const member = await Member.create({ name, lastname, position });
        res.status(201).json({
            error: false,
            member,
            message: "note created successfully"
        });
    } catch (err) {
        next(err)
    }
}

export const editMember = async(req, res, next) => {
    const memberId = req.params.id

    const { name, lastname, position } = req.body //ไปเอาของที่มีอยู่แล้วไม่ต้องtags [] deault ไปเอาของมากจาก req.body
    
    try {
        const member = await Member.findOne({_id: memberId}) //ในmongodbจะมี_idที่ตั้งไว้ให้
        if(!member){ //เช็คว่าnoteที่เรียกมีอยู่จริงไหม
            new Error("Member not found!");
            error.status = 404;
            return next(error);
        }
        //เช็คว่าnote 
        if (name) member.name = name;
        if (lastname) member.lastname = lastname;
        if (position) member.position = position;
        
        await member.save()

        res.status(201).json({
            error: false,
            member: member,
            message: "member updated successfully"
        });
    } catch (err) {
        next(err);
    }
}


export const deleteMember = async(req, res, next) => {
    const memberId = req.params.id

    try {

        const member = await Member.findOne({_id: memberId})
        if (!member) {
            const error = new Error("Member not found!");
            error.status = 404;
            return next(error)
        }

        await Member.deleteOne({_id: memberId})

        res.status(200).json({
            error: false,
            message: "member deleted successfully"
        });

    } catch (err) {
        next(err);
        
    }
}