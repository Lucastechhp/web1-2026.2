function mostrar (){
    var objIptNome = document.getElementById("iptNome");
    console.log(typeof(objIptNome));

    var username = objIptNome.value;

    objIptNome.style.backgroundColor = "red";

    var objDiv = document.querySelector("#spnMsg");
    objSpnSmg.innerHTML = "Olá " + username;
    alert(username);


}