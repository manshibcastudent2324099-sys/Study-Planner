<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Study Planner Auth</title>

  <style>

    body{
      font-family: Arial;
      background:#f4f4f4;
      display:flex;
      justify-content:center;
      align-items:center;
      height:100vh;
    }

    .container{
      width:400px;
      background:white;
      padding:30px;
      border-radius:10px;
      box-shadow:0 0 10px rgba(0,0,0,0.1);
    }

    h1{
      text-align:center;
      margin-bottom:10px;
    }

    p{
      text-align:center;
      color:gray;
    }

    .tabs{
      display:flex;
      margin-top:20px;
      margin-bottom:20px;
    }

    .tabs button{
      flex:1;
      padding:10px;
      border:none;
      cursor:pointer;
      background:#ddd;
      font-size:16px;
    }

    .tabs button.active{
      background:#007bff;
      color:white;
    }

    form{
      display:none;
    }

    form.active{
      display:block;
    }

    input{
      width:100%;
      padding:12px;
      margin:10px 0;
      border-radius:5px;
      border:1px solid #ccc;
    }

    button.submit-btn{
      width:100%;
      padding:12px;
      background:#007bff;
      color:white;
      border:none;
      border-radius:5px;
      cursor:pointer;
      font-size:16px;
    }

  </style>

</head>
<body>

<div class="container">

  <h1>Study Planner</h1>
  <p>Smart Web-Based Study Management System</p>

  <div class="tabs">
    <button id="loginTab" class="active" onclick="showLogin()">Login</button>
    <button id="signupTab" onclick="showSignup()">Register</button>
  </div>

  <!-- LOGIN FORM -->

  <form id="loginForm" class="active" action="login.php" method="POST">

    <input type="email" name="email" placeholder="Enter Email" required>

    <input type="password" name="password" placeholder="Enter Password" required>

    <button type="submit" class="submit-btn">Login</button>

  </form>

  <!-- SIGNUP FORM -->

  <form id="signupForm" action="signup.php" method="POST">

    <input type="text" name="name" placeholder="Enter Name" required>

    <input type="email" name="email" placeholder="Enter Email" required>

    <input type="password" name="password" placeholder="Enter Password" required>

    <button type="submit" class="submit-btn">Register</button>

  </form>

</div>

<script>

function showLogin(){

  document.getElementById("loginForm").classList.add("active");
  document.getElementById("signupForm").classList.remove("active");

  document.getElementById("loginTab").classList.add("active");
  document.getElementById("signupTab").classList.remove("active");
}

function showSignup(){

  document.getElementById("signupForm").classList.add("active");
  document.getElementById("loginForm").classList.remove("active");

  document.getElementById("signupTab").classList.add("active");
  document.getElementById("loginTab").classList.remove("active");
}

</script>

</body>
</html>