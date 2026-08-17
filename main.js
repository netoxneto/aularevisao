function ShowMyName(){
    var myName = document.getElementById("input-name").value;
    var campo = document.getElementById("myname");

    campo.innerHTML += `Seja bem vindo, ${myName}!`;
}