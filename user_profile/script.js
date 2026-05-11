let students = JSON.parse(localStorage.getItem("students")) || [];

// Show form
function showForm() {
  document.getElementById("formSection").style.display = "block";
  document.getElementById("tableSection").style.display = "none";
}

// Show table
function showStudents() {
  document.getElementById("formSection").style.display = "none";
  document.getElementById("tableSection").style.display = "block";
  loadStudents();
}

// Save student
function saveStudent() {
  let reg = document.getElementById("reg").value;
  let name = document.getElementById("name").value;
  let level = document.getElementById("level").value;
  let branch = document.getElementById("branch").value;
  let year = document.getElementById("year").value;
  let semester = document.getElementById("semester").value;

  if(reg === "" || name === "" || level === "" || branch === "" || year === "" || semester === "") {
    alert("Fill all fields");
    return;
  }

  let student = { reg, name, level, branch, year, semester };
  students.push(student);

  localStorage.setItem("students", JSON.stringify(students));

  alert("Student Saved!");
  clearForm();
}

// Load students
function loadStudents() {
  let table = document.getElementById("studentTable");
  table.innerHTML = "";

  students.forEach((s, index) => {
    let row = `
      <tr>
        <td>${s.reg}</td>
        <td>${s.name}</td>
        <td>${s.level}</td>
        <td>${s.branch}</td>
        <td>${s.year}</td>
        <td>${s.semester}</td>
        <td>
          <button onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

// Delete student
function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  loadStudents();
}

// Clear form
function clearForm() {
  document.getElementById("reg").value = "";
  document.getElementById("name").value = "";
  document.getElementById("level").value = "";
  document.getElementById("branch").value = "";
  document.getElementById("year").value = "";
  document.getElementById("semester").value = "";
}

// Backup (download file)
function backupData() {
  let data = JSON.stringify(students);
  let blob = new Blob([data], { type: "application/json" });

  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "students_backup.json";
  a.click();
}

// Restore (upload file)
function restoreData() {
  let input = document.createElement("input");
  input.type = "file";

  input.onchange = function(e) {
    let file = e.target.files[0];
    let reader = new FileReader();

    reader.onload = function() {
      students = JSON.parse(reader.result);
      localStorage.setItem("students", JSON.stringify(students));
      alert("Data Restored!");
    };

    reader.readAsText(file);
  };

  input.click();
}

// Generate report
function generateReport() {
  let totalStudents = students.length;
  alert(`Total Students: ${totalStudents}`);
}

// Update mode
function updateMode() {
  alert("Update mode not implemented yet.");
}

// Delete mode
function deleteMode() {
  alert("Delete mode is active. Use Delete buttons in the table.");
}

// Backup mode
function backupMode() {
  backupData();
}

// Restore mode
function restoreMode() {
  restoreData();
}

// Exit
function exitApp() {
  alert("You can close the tab.");
}

// Default view-Login
showForm();

function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  // Simple fixed login (for demo)
  if(user === "admin" && pass === "1234") {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "index.html"; // go to main page
  } else {
    alert("Invalid Username or Password");
  }
}