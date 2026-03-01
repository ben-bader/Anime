<?php 
 require("conn.php");
 $req = "SELECT * From users WHERE username = '".$_POST['username']."' AND password = '".$_POST['password']."'";
 $result = mysqli_query($conn, $req);
    if (mysqli_num_rows($result) > 0) {
        header("Location: ../main/index.html");
    } else {
        echo "<script>alert('Invalid username or password');</script>";
        echo "<script>window.location.href='../login/login.html';</script>";
    }   



?>