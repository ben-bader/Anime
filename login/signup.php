<?php 
 require("conn.php");
       if(isset($_POST['submit'])) {
        $username = $_POST['username'];
        $email = $_POST['email'];
        $password = $_POST['password'];
        $query = "INSERT INTO users (username, email, password) VALUES ('$username', '$email', '$password')";
        $usrReq = "SELECT username FROM users where username =" . $username;
        $userRes = mysqli_query($conn,$usrReq);
        $result = mysqli_query($conn, $query);
        if ($result) {
    
         header("Location: ../main/index.html");
           
           
            
        } else {
            echo "Error: " . mysqli_error($conn);
        }
    
    } 
    mysqli_close($conn);

?>