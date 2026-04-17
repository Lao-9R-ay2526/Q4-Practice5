function secure(){
    let password = "5";

    do {
        password = prompt("Enter a password longer than 4 characters", "pass");
    } while (!password || password.length < 5);

    window.alert("Entered Password: " + password);
}