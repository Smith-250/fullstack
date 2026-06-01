
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import { deleteStudent, getStudent, getStudents, insertStudent, updateStudent } from './functions/students.js';
import { login, register } from './functions/users.js';
const app=express();
const port=process.env.PORT;

app.use(cors());
app.use(express.json());



//select
app.get('/select',getStudents)
app.post('/insert',insertStudent)
app.get('/select/:id',getStudent)
app.put('/update/:id',updateStudent)
app.delete('/delete/:id',deleteStudent)

//apid for login and register


app.post('/register',register)
app.post('/login',login)


//insert6b data into the students


app.listen(port,()=>{
    console.log(`Our server Is Listen To http://localhost:${port}/`);
});