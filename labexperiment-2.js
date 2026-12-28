

// Step 2: Create Collection
db.createCollection("students")

// Step 3: Insert Student Data
db.students.insertMany([
    {
        name: "Rahul",
        age: 20,
        course: "BTech"
    },
    {
        name: "Aman",
        age: 21,
        course: "BCA"
    },
    {
        name: "Priya",
        age: 22,
        course: "MCA"
    }
])

// Step 4: Display All Students
db.students.find()

// Step 5: Search Student
db.students.find({name: "Rahul"})

// Step 6: Update Student
db.students.updateOne(
    {name: "Rahul"},
    {$set: {age: 23}}
)

// Step 7: Delete Student
db.students.deleteOne({name: "Aman"})

// Step 8: Display Final Records
db.students.find()
