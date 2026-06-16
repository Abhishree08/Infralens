const projectModel = require("../models/project.model")
const jwt = require("jsonwebtoken")
const {uploadFile}=require("../services/storage.service")
const Notification = require("../models/notification.model");
async function createProject(req,res){

console.log(req.body);

  
     const {
        name,
        location,
         city,
        status,
        budget,
        progress,
        politician,
        startDate,
        endDate,
      
    } = req.body;

    //   console.log("Name =", name);

     const file = req.file;

    const result=await uploadFile(file.buffer.toString('base64'))
     const project = await projectModel.create({
        name,
        location,
        city,
        status,
        budget,
        progress,
        politician,
        startDate,
        endDate,
        image:result.url,
        createdBy: req.user.id
    })
    await Notification.create({
    type: "project",
    title: "New Project Added",
    message: `${project.name} has been added`,
    projectId: project._id
});


    res.status(201).json({
        message:"project is created",
        project
    }
        
   
    //  catch(err){
    // console.log("ERROR =>", err);
    // console.log("ERRORS =>", err.errors);

    // return res.status(500).json({
    //     message: err.message
    // });
//     }
// }
    )}


async function updateProject(req, res) {
    try {
    

        const updatedProject = await projectModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
 await Notification.create({
    type: "project",
    title: "Project Updated",
    message: `${updatedProject.name} has been updated`,
    projectId: updatedProject._id
});
        if (!updatedProject) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project updated successfully",
            project: updatedProject
        });

    } catch (err) {
        console.log("ERROR =>", err);

        res.status(500).json({
            message: err.message
        });
    }
}

async function deleteProject(req, res) {
    try {
        const { id } = req.params;

        const project = await projectModel.findByIdAndDelete(id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}

async function getAllProjects(req, res) {
    try {
        const projects = await projectModel.find();

        res.status(200).json({
            projects
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}


async function getAllProjectsByCity(req, res) {
  if (!req.user) {
            return res.status(401).json({
                message: "Galti: Aapka user login nahi hai! Token/Cookie backend tak nahi pahonchi."
            });
        }

        // 2. Agar user hai par city nahi hai
        if (!req.user.city) {
            return res.status(400).json({
                message: "Galti: User toh mil gaya, par uske token ke andar 'city' ka naam nahi hai.",
                userData: req.user // Isse hume dikh jayega ki token me kya-kya aaya h
            });
}
    try {
        const projects = await projectModel.find({
  city: req.user.city,
});

       res.status(200).json({
        success: true,
        city: req.user.city, // 👈 Yeh ab crystal clear data bhejega
        projects
    });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}


async function getProjectById(req, res) {
    try {
        const { id } = req.params;

        const project = await projectModel.findById(id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            project
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}
module.exports={createProject,updateProject,deleteProject,getAllProjects,getProjectById,getAllProjectsByCity};








