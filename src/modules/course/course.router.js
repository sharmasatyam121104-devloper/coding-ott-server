import { Router } from "express";
import { createCourse, getAllCourse, getCourseById } from "./course.controller.js";

const CourseRouter = Router()

CourseRouter.post('/', createCourse)
CourseRouter.get('/', getAllCourse)
CourseRouter.post('/:id', getCourseById)

export default CourseRouter