// script.js


document.addEventListener("DOMContentLoaded", function () {
    // Cadastro vendedor
    const formCadastro = document.getElementById("cadastroVendedor");
    if(formCadastro){
        formCadastro.addEventListener("submit", function(e){
            e.preventDefault();
            alert("Cadastro feito! Agora faça login.");
            window.location.href = "login.html";
        });
    }


    // Login vendedor
    const formLogin = document.getElementById("loginVendedor");
    if(formLogin){
        formLogin.addEventListener("submit", function(e){
            e.preventDefault();
            alert("Login efetuado! Entrando no painel.");
            window.location.href = "painel.html";
        });
    }


    // Publicar produto
    const formProduto = document.getElementById("formProduto");
    if(formProduto){
        formProduto.addEventListener("submit", function(e){
            e.preventDefault();
            alert("Produto publicado!");
        });
    }
});