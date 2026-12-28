import {db} from "../../utils/db";

export default async function handler(req,res){
    if(req.method === "GET"){
        try{
            const result = await db.query("SELECT * FROM schools");
            res.status(200).json(result.rows);

        }catch(error){
            console.error("DB error:", error);
            res.status(500).json({error:"Could not load schools. Please try again."});
        }
    }else{
        res.status(405).json({message:"Method not allowed"});
    }
}