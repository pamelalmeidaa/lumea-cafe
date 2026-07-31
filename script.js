const cepInput = document.getElementById("cep");
const botaoBuscar = document.getElementById("buscarCep");
const resultado = document.getElementById("resultadoCep");
const btnConhecer = document.getElementById("btnConhecer");
const formContato = document.querySelector("#contato form");

botaoBuscar.addEventListener("click", buscarCep);


btnConhecer.addEventListener("click", () => {
    document.getElementById("especialidades").scrollIntoView({
        behavior: "smooth"
    });
});

formContato.addEventListener("submit", (e) => {
    e.preventDefault();
    formContato.reset();
    alert("Obrigado pela mensagem! Em breve entraremos em contato.");
});

async function buscarCep() {
    const cep = cepInput.value.replace(/\D/g, "");

    if (cep.length !== 8) {
        resultado.innerHTML = "<p>Digite um CEP válido.</p>";
        return;
    }

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if (dados.erro) {
            resultado.innerHTML = "<p>CEP não encontrado.</p>";
            return;
        }

        resultado.innerHTML = `
            <p><strong>Rua:</strong> ${dados.logradouro}</p>
            <p><strong>Bairro:</strong> ${dados.bairro}</p>
            <p><strong>Cidade:</strong> ${dados.localidade}</p>
            <p><strong>Estado:</strong> ${dados.uf}</p>
        `;
    } catch (erro) {
        resultado.innerHTML = "<p>Erro ao buscar o CEP. Tente novamente.</p>";
    }

}