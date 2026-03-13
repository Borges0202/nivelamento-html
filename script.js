//javascript = linguagem de programação que tem a finalidade de interagir com html
//variaveis = contêineres que servem para armazenar dados, podem ser declaradoscomo:var,let e const.

function envio() {
    const name = document.getElementById('name').value;
    const localMessage = document.getElementById("messageGreats");

    if (name.trim() === "") {
        alert("por favor, digite o nome antes de enviar");
        return;
    }

    const email= document.getElementById('email').value;
    let confirmaEmail = document.getElementById('confirmaEmail').value;

    if (email.trim() === "") {
        alert("por favor, digite um email valido");
        return;
    }

    if (confirmaEmail !== email) {
        alert("os email não coincidem");
        return;
    }

    const message = `Obrigado pelo envio, ${name}! Recebemos seus dados com sucesso!`;
    localMessage.innerText = message;
    localMessage.style.color = "blue";
    localMessage.style.fontWeight = "bold";
}