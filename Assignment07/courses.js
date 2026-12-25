const mysql=require('mysql2/promise');
const dotenv=require('dotenv');
dotenv.config();


async function getAllcourses() {
    try{

        const db= await mysql.createConnection(
            {
                host:process.env.DB_HOST,
                port:process.env.DB_PORT || 3306,
                user:process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database:process.env.DB_NAME
            }
        )

        const[rows,cols]= await db.execute("SELECT * FROM courses")
        console.table(rows)
        await db.end()

    }catch(err){
        console.log("Error:",err.message)
    }

    
}
getAllcourses() 

async function  getCourseById(course_id) {
    try{

        const db= await mysql.createConnection(
            {
                host:process.env.DB_HOST,
                port:process.env.DB_PORT || 3306,
                user:process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database:process.env.DB_NAME
            }
        )

        const[rows]= await db.execute( "SELECT * FROM courses WHERE course_id =?",[course_id])

        console.table(rows)
        await db.end()

    }catch(err){
        console.log("Error:",err.message)
    }

    
}
 getCourseById(1)
