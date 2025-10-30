
test> use studentDB
switched to db studentDB
***.**
studentDB> db.students.insertMany([
...   {
...     "name": "Aarav Patel",
...     "age": 22,
...     "email": "aarav.patel@example.com",
...     "course": "MERN Stack",
...     "batch": "B001",
...     "mentor": "Pratik Sabale",
...     "joiningDate": "2024-09-01",
...     "fees": 12000,
...     "status": "active",
...     "skills": ["HTML", "CSS", "JavaScript"],
...     "attendance": 90
...   },
...   {
...     "name": "Riya Sharma",
...     "age": 21,
...     "email": "riya.sharma@example.com",
...     "course": "Python Full Stack",
...     "batch": "B002",
...     "mentor": "Shreeraj Jadhav",
...     "joiningDate": "2024-08-15",
...     "fees": 11000,
...     "status": "active",
...     "skills": ["Python", "Flask", "MySQL"],
...     "attendance": 95
...   },
...   {
...     "name": "Rahul Deshmukh",
...     "age": 23,
...     "email": "rahul.deshmukh@example.com",
...     "course": "UI/UX Design",
...     "batch": "B003",
...     "mentor": "Rutvij Joshi",
...     "joiningDate": "2024-07-20",
...     "fees": 10000,
...     "status": "inactive",
...     "skills": ["Figma", "Canva", "Adobe XD"],
...     "attendance": 60
...   },
...   {
...     "name": "Sneha Kulkarni",
...     "age": 20,
...     "email": "sneha.kulkarni@example.com",
...     "course": "ReactJS",
...     "batch": "B004",
...     "mentor": "Pratik Sabale",
...     "joiningDate": "2024-09-10",
...     "fees": 9000,
...     "status": "active",
...     "skills": ["React", "Bootstrap", "APIs"],
...     "attendance": 88
...   },
...   {
...     "name": "Karan Joshi",
...     "age": 24,
...     "email": "karan.joshi@example.com",
...     "course": "DevOps",
...     "batch": "B005",
...     "mentor": "Shreeraj Jadhav",
...     "joiningDate": "2024-08-01",
...     "fees": 15000,
...     "status": "active",
...     "skills": ["Docker", "Kubernetes", "AWS"],
...     "attendance": 92
...   }
... ])
...
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('68e5ff0833a36eb644cebea4'),
    '1': ObjectId('68e5ff0833a36eb644cebea5'),
    '2': ObjectId('68e5ff0833a36eb644cebea6'),
    '3': ObjectId('68e5ff0833a36eb644cebea7'),
    '4': ObjectId('68e5ff0833a36eb644cebea8')
  }
}
**Insert one student record with your own details**
studentDB> db.students.insertOne({
...   name: "Jyoti Ghuge",
...   age: 24,
...   email: "jyoti.ghuge@example.com",
...   course: "Angular Full Stack",
...   batch: "B006",
...   mentor: "Pratik Sabale",
...   joiningDate: "2024-10-01",
...   fees: 13000,
...   status: "active",
...   skills: ["HTML", "CSS", "JavaScript", "Angular"],
...   attendance: 93
... })
...
{
  acknowledged: true,
  insertedId: ObjectId('68e5ff3133a36eb644cebea9')
}
***Insert two student records together using insertMany().**
studentDB> db.students.insertMany([
...   {
...     name: "Neha Patil",
...     age: 23,
...     email: "neha.patil@example.com",
...     course: "ReactJS Advanced",
...     batch: "B007",
...     mentor: "Rutvij Joshi",
...     joiningDate: "2024-10-10",
...     fees: 10000,
...     status: "active",
...     skills: ["React", "Redux", "JavaScript"],
...     attendance: 90
...   },
...   {
...     name: "Rohan Kulkarni",
...     age: 25,
...     email: "rohan.kulkarni@example.com",
...     course: "NodeJS Backend",
...     batch: "B008",
...     mentor: "Shreeraj Jadhav",
...     joiningDate: "2024-10-12",
...     fees: 12000,
...     status: "active",
...     skills: ["Node.js", "Express", "MongoDB"],
...     attendance: 88
...   }
... ])
...
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('68e5ff6233a36eb644cebeaa'),
    '1': ObjectId('68e5ff6233a36eb644cebeab')
  }
}
***Insert one student whose course is *ReactJS* and mentor is *Pratik Sabale*.***
studentDB> db.students.insertOne({
...   name: "Tanvi Deshpande",
...   age: 22,
...   email: "tanvi.deshpande@example.com",
...   course: "ReactJS",
...   batch: "B009",
...   mentor: "Pratik Sabale",
...   joiningDate: "2024-10-15",
...   fees: 9500,
...   status: "active",
...   skills: ["HTML", "CSS", "JavaScript", "ReactJS"],
...   attendance: 91
... })
...
{
  acknowledged: true,
  insertedId: ObjectId('68e5ff9433a36eb644cebeac')
}

***Insert one student whose course is *UI/UX Design* and status is *inactive*.****
studentDB> db.students.insertOne({
...   name: "Meera Naik",
...   age: 23,
...   email: "meera.naik@example.com",
...   course: "UI/UX Design",
...   batch: "B010",
...   mentor: "Rutvij Joshi",
...   joiningDate: "2024-10-20",
...   fees: 10500,
...   status: "inactive",
...   skills: ["Figma", "Canva", "Adobe XD"],
...   attendance: 65
... })
...
{
  acknowledged: true,
  insertedId: ObjectId('68e5ffac33a36eb644cebead')
}
****Display all students in the collection.***
studentDB> db.students.find().pretty()
[
  {
    _id: ObjectId('68e5ff0833a36eb644cebea4'),
    name: 'Aarav Patel',
    age: 22,
    email: 'aarav.patel@example.com',
    course: 'MERN Stack',
    batch: 'B001',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-09-01',
    fees: 12000,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript' ],
    attendance: 90
  },
  {
    _id: ObjectId('68e5ff0833a36eb644cebea5'),
    name: 'Riya Sharma',
    age: 21,
    email: 'riya.sharma@example.com',
    course: 'Python Full Stack',
    batch: 'B002',
    mentor: 'Shreeraj Jadhav',
    joiningDate: '2024-08-15',
    fees: 11000,
    status: 'active',
    skills: [ 'Python', 'Flask', 'MySQL' ],
    attendance: 95
  },
  {
    _id: ObjectId('68e5ff0833a36eb644cebea6'),
    name: 'Rahul Deshmukh',
    age: 23,
    email: 'rahul.deshmukh@example.com',
    course: 'UI/UX Design',
    batch: 'B003',
    mentor: 'Rutvij Joshi',
    joiningDate: '2024-07-20',
    fees: 10000,
    status: 'inactive',
    skills: [ 'Figma', 'Canva', 'Adobe XD' ],
    attendance: 60
  },
  {
    _id: ObjectId('68e5ff0833a36eb644cebea7'),
    name: 'Sneha Kulkarni',
    age: 20,
    email: 'sneha.kulkarni@example.com',
    course: 'ReactJS',
    batch: 'B004',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-09-10',
    fees: 9000,
    status: 'active',
    skills: [ 'React', 'Bootstrap', 'APIs' ],
    attendance: 88
  },
  {
    _id: ObjectId('68e5ff0833a36eb644cebea8'),
    name: 'Karan Joshi',
    age: 24,
    email: 'karan.joshi@example.com',
    course: 'DevOps',
    batch: 'B005',
    mentor: 'Shreeraj Jadhav',
    joiningDate: '2024-08-01',
    fees: 15000,
    status: 'active',
    skills: [ 'Docker', 'Kubernetes', 'AWS' ],
    attendance: 92
  },
  {
    _id: ObjectId('68e5ff3133a36eb644cebea9'),
    name: 'Jyoti Ghuge',
    age: 24,
    email: 'jyoti.ghuge@example.com',
    course: 'Angular Full Stack',
    batch: 'B006',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-10-01',
    fees: 13000,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript', 'Angular' ],
    attendance: 93
  },
  {
    _id: ObjectId('68e5ff6233a36eb644cebeaa'),
    name: 'Neha Patil',
    age: 23,
    email: 'neha.patil@example.com',
    course: 'ReactJS Advanced',
    batch: 'B007',
    mentor: 'Rutvij Joshi',
    joiningDate: '2024-10-10',
    fees: 10000,
    status: 'active',
    skills: [ 'React', 'Redux', 'JavaScript' ],
    attendance: 90
  },
  {
    _id: ObjectId('68e5ff6233a36eb644cebeab'),
    name: 'Rohan Kulkarni',
    age: 25,
    email: 'rohan.kulkarni@example.com',
    course: 'NodeJS Backend',
    batch: 'B008',
    mentor: 'Shreeraj Jadhav',
    joiningDate: '2024-10-12',
    fees: 12000,
    status: 'active',
    skills: [ 'Node.js', 'Express', 'MongoDB' ],
    attendance: 88
  },
  {
    _id: ObjectId('68e5ff9433a36eb644cebeac'),
    name: 'Tanvi Deshpande',
    age: 22,
    email: 'tanvi.deshpande@example.com',
    course: 'ReactJS',
    batch: 'B009',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-10-15',
    fees: 9500,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript', 'ReactJS' ],
    attendance: 91
  },
  {
    _id: ObjectId('68e5ffac33a36eb644cebead'),
    name: 'Meera Naik',
    age: 23,
    email: 'meera.naik@example.com',
    course: 'UI/UX Design',
    batch: 'B010',
    mentor: 'Rutvij Joshi',
    joiningDate: '2024-10-20',
    fees: 10500,
    status: 'inactive',
    skills: [ 'Figma', 'Canva', 'Adobe XD' ],
    attendance: 65
  }
]
***Display only the names and courses of all students.***
studentDB> db.students.find({}, { name: 1, course: 1, _id: 0 })
[
  { name: 'Aarav Patel', course: 'MERN Stack' },
  { name: 'Riya Sharma', course: 'Python Full Stack' },
  { name: 'Rahul Deshmukh', course: 'UI/UX Design' },
  { name: 'Sneha Kulkarni', course: 'ReactJS' },
  { name: 'Karan Joshi', course: 'DevOps' },
  { name: 'Jyoti Ghuge', course: 'Angular Full Stack' },
  { name: 'Neha Patil', course: 'ReactJS Advanced' },
  { name: 'Rohan Kulkarni', course: 'NodeJS Backend' },
  { name: 'Tanvi Deshpande', course: 'ReactJS' },
  { name: 'Meera Naik', course: 'UI/UX Design' }
]

***Find all students where the course is *ReactJS*.***
studentDB> db.students.find({ course: "ReactJS" }).pretty()
[
  {
    _id: ObjectId('68e5ff0833a36eb644cebea7'),
    name: 'Sneha Kulkarni',
    age: 20,
    email: 'sneha.kulkarni@example.com',
    course: 'ReactJS',
    batch: 'B004',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-09-10',
    fees: 9000,
    status: 'active',
    skills: [ 'React', 'Bootstrap', 'APIs' ],
    attendance: 88
  },
  {
    _id: ObjectId('68e5ff9433a36eb644cebeac'),
    name: 'Tanvi Deshpande',
    age: 22,
    email: 'tanvi.deshpande@example.com',
    course: 'ReactJS',
    batch: 'B009',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-10-15',
    fees: 9500,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript', 'ReactJS' ],
    attendance: 91
  }
]

****Find all students where the status is *active*.***
studentDB> db.students.find({ status: "active" }).pretty()
[
  {
    _id: ObjectId('68e5ff0833a36eb644cebea4'),
    name: 'Aarav Patel',
    age: 22,
    email: 'aarav.patel@example.com',
    course: 'MERN Stack',
    batch: 'B001',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-09-01',
    fees: 12000,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript' ],
    attendance: 90
  },
  {
    _id: ObjectId('68e5ff0833a36eb644cebea5'),
    name: 'Riya Sharma',
    age: 21,
    email: 'riya.sharma@example.com',
    course: 'Python Full Stack',
    batch: 'B002',
    mentor: 'Shreeraj Jadhav',
    joiningDate: '2024-08-15',
    fees: 11000,
    status: 'active',
    skills: [ 'Python', 'Flask', 'MySQL' ],
    attendance: 95
  },
  {
    _id: ObjectId('68e5ff0833a36eb644cebea7'),
    name: 'Sneha Kulkarni',
    age: 20,
    email: 'sneha.kulkarni@example.com',
    course: 'ReactJS',
    batch: 'B004',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-09-10',
    fees: 9000,
    status: 'active',
    skills: [ 'React', 'Bootstrap', 'APIs' ],
    attendance: 88
  },
  {
    _id: ObjectId('68e5ff0833a36eb644cebea8'),
    name: 'Karan Joshi',
    age: 24,
    email: 'karan.joshi@example.com',
    course: 'DevOps',
    batch: 'B005',
    mentor: 'Shreeraj Jadhav',
    joiningDate: '2024-08-01',
    fees: 15000,
    status: 'active',
    skills: [ 'Docker', 'Kubernetes', 'AWS' ],
    attendance: 92
  },
  {
    _id: ObjectId('68e5ff3133a36eb644cebea9'),
    name: 'Jyoti Ghuge',
    age: 24,
    email: 'jyoti.ghuge@example.com',
    course: 'Angular Full Stack',
    batch: 'B006',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-10-01',
    fees: 13000,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript', 'Angular' ],
    attendance: 93
  },
  {
    _id: ObjectId('68e5ff6233a36eb644cebeaa'),
    name: 'Neha Patil',
    age: 23,
    email: 'neha.patil@example.com',
    course: 'ReactJS Advanced',
    batch: 'B007',
    mentor: 'Rutvij Joshi',
    joiningDate: '2024-10-10',
    fees: 10000,
    status: 'active',
    skills: [ 'React', 'Redux', 'JavaScript' ],
    attendance: 90
  },
  {
    _id: ObjectId('68e5ff6233a36eb644cebeab'),
    name: 'Rohan Kulkarni',
    age: 25,
    email: 'rohan.kulkarni@example.com',
    course: 'NodeJS Backend',
    batch: 'B008',
    mentor: 'Shreeraj Jadhav',
    joiningDate: '2024-10-12',
    fees: 12000,
    status: 'active',
    skills: [ 'Node.js', 'Express', 'MongoDB' ],
    attendance: 88
  },
  {
    _id: ObjectId('68e5ff9433a36eb644cebeac'),
    name: 'Tanvi Deshpande',
    age: 22,
    email: 'tanvi.deshpande@example.com',
    course: 'ReactJS',
    batch: 'B009',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-10-15',
    fees: 9500,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript', 'ReactJS' ],
    attendance: 91
  }
]
*****Display only the names and mentors of all students.********
studentDB> db.students.find({}, { name: 1, mentor: 1, _id: 0 })
[
  { name: 'Aarav Patel', mentor: 'Pratik Sabale' },
  { name: 'Riya Sharma', mentor: 'Shreeraj Jadhav' },
  { name: 'Rahul Deshmukh', mentor: 'Rutvij Joshi' },
  { name: 'Sneha Kulkarni', mentor: 'Pratik Sabale' },
  { name: 'Karan Joshi', mentor: 'Shreeraj Jadhav' },
  { name: 'Jyoti Ghuge', mentor: 'Pratik Sabale' },
  { name: 'Neha Patil', mentor: 'Rutvij Joshi' },
  { name: 'Rohan Kulkarni', mentor: 'Shreeraj Jadhav' },
  { name: 'Tanvi Deshpande', mentor: 'Pratik Sabale' },
  { name: 'Meera Naik', mentor: 'Rutvij Joshi' }
]

*******Find all students whose mentor is *Pratik Sabale*.****
studentDB> db.students.find({ mentor: "Pratik Sabale" }).pretty()
[
  {
    _id: ObjectId('68e5ff0833a36eb644cebea4'),
    name: 'Aarav Patel',
    age: 22,
    email: 'aarav.patel@example.com',
    course: 'MERN Stack',
    batch: 'B001',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-09-01',
    fees: 12000,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript' ],
    attendance: 90
  },
  {
    _id: ObjectId('68e5ff0833a36eb644cebea7'),
    name: 'Sneha Kulkarni',
    age: 20,
    email: 'sneha.kulkarni@example.com',
    course: 'ReactJS',
    batch: 'B004',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-09-10',
    fees: 9000,
    status: 'active',
    skills: [ 'React', 'Bootstrap', 'APIs' ],
    attendance: 88
  },
  {
    _id: ObjectId('68e5ff3133a36eb644cebea9'),
    name: 'Jyoti Ghuge',
    age: 24,
    email: 'jyoti.ghuge@example.com',
    course: 'Angular Full Stack',
    batch: 'B006',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-10-01',
    fees: 13000,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript', 'Angular' ],
    attendance: 93
  },
  {
    _id: ObjectId('68e5ff9433a36eb644cebeac'),
    name: 'Tanvi Deshpande',
    age: 22,
    email: 'tanvi.deshpande@example.com',
    course: 'ReactJS',
    batch: 'B009',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-10-15',
    fees: 9500,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript', 'ReactJS' ],
    attendance: 91
  }
]
*********Find all students whose batch code is *B001*.*********
studentDB> db.students.find({ batch: "B001" }).pretty()
[
  {
    _id: ObjectId('68e5ff0833a36eb644cebea4'),
    name: 'Aarav Patel',
    age: 22,
    email: 'aarav.patel@example.com',
    course: 'MERN Stack',
    batch: 'B001',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-09-01',
    fees: 12000,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript' ],
    attendance: 90
  }
]
*********Find all students whose course is *MERN Stack*.****
studentDB> db.students.find({ course: "MERN Stack" }).pretty()
[
  {
    _id: ObjectId('68e5ff0833a36eb644cebea4'),
    name: 'Aarav Patel',
    age: 22,
    email: 'aarav.patel@example.com',
    course: 'MERN Stack',
    batch: 'B001',
    mentor: 'Pratik Sabale',
    joiningDate: '2024-09-01',
    fees: 12000,
    status: 'active',
    skills: [ 'HTML', 'CSS', 'JavaScript' ],
    attendance: 90
  }
]
*****Display only the name, email, and course of all students.***
studentDB> db.students.find({}, { name: 1, email: 1, course: 1, _id: 0 })
[
  {
    name: 'Aarav Patel',
    email: 'aarav.patel@example.com',
    course: 'MERN Stack'
  },
  {
    name: 'Riya Sharma',
    email: 'riya.sharma@example.com',
    course: 'Python Full Stack'
  },
  {
    name: 'Rahul Deshmukh',
    email: 'rahul.deshmukh@example.com',
    course: 'UI/UX Design'
  },
  {
    name: 'Sneha Kulkarni',
    email: 'sneha.kulkarni@example.com',
    course: 'ReactJS'
  },
  {
    name: 'Karan Joshi',
    email: 'karan.joshi@example.com',
    course: 'DevOps'
  },
  {
    name: 'Jyoti Ghuge',
    email: 'jyoti.ghuge@example.com',
    course: 'Angular Full Stack'
  },
  {
    name: 'Neha Patil',
    email: 'neha.patil@example.com',
    course: 'ReactJS Advanced'
  },
  {
    name: 'Rohan Kulkarni',
    email: 'rohan.kulkarni@example.com',
    course: 'NodeJS Backend'
  },
  {
    name: 'Tanvi Deshpande',
    email: 'tanvi.deshpande@example.com',
    course: 'ReactJS'
  },
  {
    name: 'Meera Naik',
    email: 'meera.naik@example.com',
    course: 'UI/UX Design'
  }
]
***Find all students whose mentor is *Rutvij Joshi* and show only their names.**
studentDB> db.students.find(
...   { mentor: "Rutvij Joshi" },
...   { name: 1, _id: 0 }
... )
...
[
  { name: 'Rahul Deshmukh' },
  { name: 'Neha Patil' },
  { name: 'Meera Naik' }
]
***Delete one student using their name.***
studentDB> db.students.deleteOne({ name: "Meera Naik" })
{ acknowledged: true, deletedCount: 1 }
**Delete all students whose status is *inactive*.***
studentDB> db.students.deleteMany({ status: "inactive" })
{ acknowledged: true, deletedCount: 1 }
****Delete all students whose mentor is *Rutvij Joshi****
studentDB> db.students.deleteMany({ mentor: "Rutvij Joshi" })
{ acknowledged: true, deletedCount: 1 }
**Delete all student records from the collection.***
studentDB> db.students.deleteMany({})
{ acknowledged: true, deletedCount: 7 }
studentDB> db.students.find().pretty()

studentDB>