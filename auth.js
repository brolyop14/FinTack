function register() {

  const name =
    document.getElementById("regName").value;

  const email =
    document.getElementById("regEmail").value;

  const password =
    document.getElementById("regPassword").value;

  if (
    !name ||
    !email ||
    !password
  ) {
    alert("Fill all fields");
    return;
  }

  const user = {
    name,
    email,
    password
  };

  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );

  alert("Registration Successful");

  window.location.href =
    "login.html";
}

function login() {

  const email =
    document.getElementById("loginEmail").value;

  const password =
    document.getElementById("loginPassword").value;

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  if (!user) {
    alert("Please register first");
    return;
  }

  if (
    email === user.email &&
    password === user.password
  ) {
    localStorage.setItem(
      "loggedIn",
      "true"
    );

    alert("Login Successful");

    window.location.href =
      "index.html";
  } else {
    alert("Invalid Credentials");
  }
}