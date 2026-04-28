import { model, Schema } from "mongoose";

const courseSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    ammount: {
        type: Number,
        required: true,
    },
    discount: {
        type: Number,
        default: 0,
    },
    thumbnail: {
        type: String,
    }
},{timestamps: true})

const CourseModel = model("Course", courseSchema)

export default CourseModel