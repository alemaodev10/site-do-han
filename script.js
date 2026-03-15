function abrirPagamento(nome, preco) {
    const modal = document.getElementById("modalPagamento");
    const info = document.getElementById("infoProduto");
    const valor = document.getElementById("valorProduto");

    info.innerText = "Comprando: " + nome;
    valor.innerText = "R$ " + preco;
    
    modal.style.display = "block";
}

function fecharModal() {
    document.getElementById("modalPagamento").style.display = "none";
}

function copiarPix() {
    const inputChave = document.getElementById("chavePix");
    inputChave.select();
    inputChave.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(inputChave.value);
    
    alert("Chave Pix copiada! ✅\nAgora abra o app do seu banco e cole.");
}

// Fecha o modal ao clicar fora dele
window.onclick = function(event) {
    const modal = document.getElementById("modalPagamento");
    if (event.target == modal) {
        fecharModal();
    }
}