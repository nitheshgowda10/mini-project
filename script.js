// Greeting when user clicks "Type Your Name"
document.getElementById("nameBtn").addEventListener("click", function() {
  let username = document.getElementById("nameInput").value;
  if (username.trim() === "") {
    alert("Please enter your name!");
  } else {
    document.getElementById("greet").innerText = "Hello, " + username + "!";
  }
});

// Change background with multiple colors
let colors = ["lightblue", "lightgreen", "lightpink", "lightyellow", "lavender", "peachpuff"];
let current = 0;

document.getElementById("bgBtn").addEventListener("click", function() {
  document.body.style.backgroundColor = colors[current];
  current = (current + 1) % colors.length; // move to next color
});

// Show numbers 1–5
let numDiv = document.getElementById("numbers");
for (let i = 1; i <= 5; i++) {
  numDiv.innerHTML += i + " ";
}

// Show/Hide secret
document.getElementById("showBtn").addEventListener("click", function() {
  document.getElementById("secret").style.display = "block";
});

document.getElementById("hideBtn").addEventListener("click", function() {
  document.getElementById("secret").style.display = "none";
});
