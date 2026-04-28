import CourseModel from "./course.model.js";

export const createCourse = async (req, res) => {
    try {
        const courses = req.body;

        if (!Array.isArray(courses) || courses.length === 0) {
            return res.status(400).json({ message: "Send an array of courses" });
        }

        for (let course of courses) {
            const { title, description, ammount, discount } = course;

            if (!title || !description || !ammount) {
                return res.status(400).json({ message: "All required fields missing in one of the courses" });
            }

            if (isNaN(ammount) || ammount <= 0) {
                return res.status(400).json({ message: "Invalid ammount in one of the courses" });
            }

            if (discount && (isNaN(discount) || discount < 0 || discount > 100)) {
                return res.status(400).json({ message: "Invalid discount in one of the courses" });
            }
        }

        const createdCourses = await CourseModel.insertMany(courses);

        res.status(201).json({
            message: "Courses added successfully",
            data: createdCourses
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



export const getAllCourse = async(req, res)=>{
    try {
        const courses = await CourseModel.find()
        res.json(courses)
    } 
    catch (error) {
        res.status(500).json({message: error.message})   
    }
}


export const getCourseById = async(req, res)=>{
    try {
        const {id} = req.params 
        const course = await CourseModel.findById(id)

        res.json(course)
    } 
    catch (error) {
        res.status(500).json({message: error.message})   
    }
}