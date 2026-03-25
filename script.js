document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent page reload

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value.trim();
    let dob = document.getElementById("dob").value.trim();

    let msg = document.getElementById("msg");

    if (name && email && phone && course && dob) {
      msg.style.color = "green";
      msg.innerText = "✅ Registration Successful!";
      this.reset(); // clear form
    } else {
      msg.style.color = "red";
      msg.innerText = "⚠️ Please fill all fields!";
    }
  });
});