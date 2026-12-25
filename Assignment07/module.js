const mysql=require('mysql2/promise');
const dotenv=require('dotenv');
dotenv.config();


async function getAllmodules() {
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

        const[rows,cols]= await db.execute("SELECT * FROM modules")
        console.table(rows)
        await db.end()

    }catch(err){
        console.log("Error:",err.message)
    }

    
}
getAllmodules() 

async function  getModuleById(module_id) {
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

        const[rows]= await db.execute( "SELECT * FROM modules WHERE module_id =?",[module_id])

        console.table(rows)
        await db.end()

    }catch(err){
        console.log("Error:",err.message)
    }

    
}
getModuleById(1)