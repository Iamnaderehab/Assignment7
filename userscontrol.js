import users from "./users.js";

//////post 
export const signup = async (req, res) => {
    try {
        const {name , email , password ,role}=req.body;
        const existuser= await users.findOne({where:{email}});

        if(existuser){
           return res.status(400).json({message:"email already exists"});
            
        }
        const user=await users.create ({name,email,password,role});
        res.status(201).json({message:"user created successfully",user});

    } catch (error) {
        res.status(500).json({message:"invalid data"});
        
    }

};

///////put

export const update= async(req,res)=>{
    try {
        const {id}=req.params;
        const {name,email,password}=req.body;
        const user=await users.findByPk(id);

        if(!user){
            user=await users.create({name,email,password,role:"user"}, {validate:false});
            return res.status(201).json({message:"user created successfully",user});
        }

        await user.update({name,email,password}, {validate:false});
        res.status(200).json({message:"user updated successfully",user});

    } catch (error) {
        res.status(500).json({message:"invalid data"});
    }


}

////find by email
export const findByEmail= async(req,res)=>{
    try {
        const {email}=req.query;
        const user=await users.findOne({where:{email}});
        if(!user){
            return res.status(404).json({message:"this email not found"});
        }
        res.status(200).json({message:"user found successfuuly",user});

    } catch (error) {
        res.status(500).json({message:"invalid data"});
    }
}

///find by id
export const findByID= async(req,res)=>{
    try {
        const {id}=req.params;
        const user=await users.findByPk(id, {
           attributes:{exclude:["role"]}
        });

        if(!user){
            return res.status(404).json({message:"this id not found"});
        }
        res.status(200).json({message:"user found successfuuly",user});

    } catch (error) {
        res.status(500).json({message:"invalid data"});
    }
}


//get all users
export const getAllUsers=async(req,res)=>{
    try {
        const allusers=await users.findAll();
        res.status(200).json({message:"all users find successfully", allusers})
        
    } catch (error) {
        res.status(500).json({message:"invalid data"});
    }
}