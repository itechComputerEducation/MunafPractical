let students = [];

function addStudent(){

let name = document.getElementById("name").value;
let course = document.getElementById("course").value;
let age = document.getElementById("age").value;

if(name === "" || course === "" || age === ""){
alert("Please fill all fields");
return;
}

let student = {
id: students.length + 1,
name: name,
course: course,
age: age
};

students.push(student);

displayStudents();
clearForm();

}

function displayStudents(){

let table = document.getElementById("studentTable");
table.innerHTML = "";

students.forEach((s,index)=>{

table.innerHTML += `
<tr>
<td>${s.id}</td>
<td>${s.name}</td>
<td>${s.course}</td>
<td>${s.age}</td>
<td><button onclick="deleteStudent(${index})">Delete</button></td>
</tr>
`;

});

document.getElementById("totalStudents").innerText = students.length;

}

function deleteStudent(index){

students.splice(index,1);

displayStudents();

}

function clearForm(){

document.getElementById("name").value="";
document.getElementById("course").value="";
document.getElementById("age").value="";

}