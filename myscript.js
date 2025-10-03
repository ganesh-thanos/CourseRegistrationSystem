function abc(){
    fetch("http://localhost:8080/course")
    .then((response)=>response.json())
    .then((data)=>{
         const dataTable = document.getElementById("coursetable");

         data.forEach(element => {
           var row =  `<tr>
               <td>${element.courseId}</td>
               <td>${element.courseName}</td>
               <td>${element.trainer}</td>
               <td>${element.durationInWeeks}</td>
             </tr>`

             dataTable.innerHTML+=row;
         });
    });
}
function cde(){
  fetch("http://localhost:8080/enrolled/students")
  .then((response)=>response.json())
  .then((datas)=>{

     const data = document.getElementById("enrolledStudents");
     datas.forEach(enroll=>{
        var row = `<tr>
        <td>${enroll.id}</td>
        <td>${enroll.name}</td>
        <td>${enroll.emailId}</td>
        <td>${enroll.courseName}</td>
        </tr>`

        data.innerHTML+=row;
     });
  });
}