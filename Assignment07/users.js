const mysql=require('mysql2/promise');
const dotenv=require('dotenv');
dotenv.config();

async function getAllUsers() {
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

        const[rows,cols]= await db.execute("SELECT * FROM users")
        console.table(rows)
        await db.end()

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

getAllUsers()



async function  getUserById(user_Id) {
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

        const[rows]= await db.execute( "SELECT * FROM users WHERE user_Id =?",[user_Id])

        console.table(rows)
        await db.end()

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

 getUserById(1)

 async function  getUserByEmail(email) {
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
 
         const[rows]= await db.execute( "SELECT * FROM users WHERE email =? ",[email])
 
         console.table(rows)
         await db.end()
 
     }catch(err){
         console.log("Error:",err.message)
     }
 
     
 }
//  getUserByEmail("sneha@gmail.com")


    async function  createUser(name, email, password, phone,designation, role) {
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
 
         const[rows]= await db.execute( "INSERT INTO users (name, email, password_hash, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)",
            [name, email, password, phone, designation, role])
 
         console.table(rows)
         await db.end()
 
     }catch(err){
         console.log("Error:",err.message)
     }
 
     
 }
//  createUser(
//         "Sneha Patil",
//         "snehaP@gmail.com",
//         "sneha123",
//         "9876543210",
//         "Coordinator",
//         "coordinator"
//  )

 async function  updateUser(userId, name, phone, designation) {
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
 
         const[rows]= await db.execute( "UPDATE users SET name=?,phone=?,designation=?,role=? WHERE user_id=? ",[phone,designation,role,user_id])
         if (rows.length > 0) {
         console.log("Email already exists!");
         await db.end();
         return null;
}

 
         console.table(rows)
         await db.end()
 
     }catch(err){
         console.log("Error:",err.message)
     }
 
     
 }
 updateUser(2, 
        "Ankita kulkarni",
        "9876553210",
        "Coordinator")





