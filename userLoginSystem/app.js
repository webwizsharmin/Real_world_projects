const users = JSON.parse(localStorage.getItem("users")) || [];

// current user
// let currentUser = userRegSystem();

// Track Login state
let isLoggedIn = false;

// Validate password
function isStrongPassword(password) {
  // Regex for: 1 Uppercase, 1 Lowercase, 1 Number, 1 Special Char, Min 8 Length
  const strongRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/;
  return strongRegex.test(password);
}

// Create Account
function createAccount() {
  let username = prompt("Enter a username:").toLocaleLowerCase();
  let password = prompt("Enter a password:");

  // Basic validation
  if (!username || username.length < 5) {
    alert("Username must be at least 5 characters long.");
    return null;
  }

  if (!isStrongPassword(password)) {
    alert("password must be strong and 8 characters long.");
    return null;
  }

  const isTaken = users.some((user) => user.username === username);

  if (isTaken && password) {
    alert("Already taken. Try another!");
    return null;
  } else {
    //   Add new user Object to array
    users.push({ username, password });
  }

  //  Save updated array back to localStorage
  localStorage.setItem("users", JSON.stringify(users));
  isLoggedIn = true;

  return { username, password };
}

// User Registration System

// Login Security
function login() {
  let attempts = 0;
  while (attempts < 3) {
    const userNameInput = prompt("Enter your username: ");
    const userPasswordInput = prompt("Enter your password: ");

    let isUsername = users.some((user) => user.username === userNameInput);
    // console.log(isUsername);
    let isPassword = users.some((user) => user.password === userPasswordInput);

    if (isUsername && isPassword) {
      isLoggedIn = true;
      alert("Login successful!");
      break;
    } else if (attempts === 2) {
      alert("Account Locked!");
    } else {
      alert("Login faild! Invalid username or password. Try again");
    }
    attempts++;
  }
}
