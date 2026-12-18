const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
]
//1. Display all student records

//for(let e of students)
    //console.log(e)-->

console.log(students)

//2. Display only the name, email and course of each student using the map() method


    const s= students.map((students)=>({
        name: students.name,
        email: students.email,
        course:students.course,

    }));
    console.log(s)

//3. Display all students enrolled in the MERN Stack course using the filter() method.

const m=students.filter((student)=> student.course==="MERN Stack");
console.log(m)

//4. Display all students who have scored more than 75 marks using the filter() method.
const topScorer = students.filter((students)=> students.marks>75);
console.log(topScorer)

//5. 5. Find the student whose ID is 3 using the find() method.
const s1= students.find((students)=> students.id===3);
console.log(s1)

//6. Sort students by their marks in descending order using the sort() method.
const s2= [...students].sort((a,b)=> b.marks- a.marks);
console.log(s2)

//7. Display the names of all students in uppercase using the map() method.
const s3= students.map((studets)=> studets.name.toUpperCase());
console.log(s3)