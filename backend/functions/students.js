import db from "../db.js";






export const getStudents = (req, res) => {
    const select="SELECT * FROM students";
    db.query(select,(err,result)=>{
        if(err) return res.status(500).json(err);
                return  res.status(200).json(result)
    })
};




export const insertStudent = (req, res) => {
    const insert="INSERT INTO students (name,email,password) VALUES(?,?,?)";
    
    db.query(insert,[req.body.name,req.body.email,req.body.password],(err,result)=>{
           if(err) return res.status(500).json(err);
                return  res.status(200).json({Message: "Student added successfully"})
    })
}
//select one by one
export const getStudent = (req, res) => {

    const { id } = req.params;

    const select = "SELECT * FROM students WHERE id=?";

    db.query(select, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        return res.status(200).json(result[0]);

    });
};

//update data into the students

export const updateStudent = (req, res) => {
    const update="UPDATE students SET name=?,email=?,password=? WHERE id=?";
    const id=req.params.id;
    db.query(update,[req.body.name,req.body.email,req.body.password,id],(err,result)=>{
         if(err) return res.status(500).json(err);
                return  res.status(200).json({Message: "Student updated successfully"})
    })
}

//delete data but one by one

export const deleteStudent = (req, res) => {
    const deletes="DELETE  FROM students WHERE id=?";
    const {id}=req.params;
    db.query(deletes,[id],(err,result)=>{
            if(err) return res.status(500).json(err);
                return  res.status(200).json({Message: "Student deleted successfully"})
    })
}