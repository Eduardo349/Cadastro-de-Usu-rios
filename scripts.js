document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cadastroForm");
  const campos = ["nome", "email", "cep", "rua", "bairro", "cidade", "estado"];

  // 🔄 Restaurar dados do LocalStorage
  campos.forEach(campo => {
    const valor = localStorage.getItem(campo);
    if (valor) document.getElementById(campo).value = valor;
  });

  // 📨 Buscar endereço automaticamente ao digitar CEP
  document.getElementById("cep").addEventListener("blur", async () => {
    const cep = document.getElementById("cep").value.replace(/\D/g, '');
    if (cep.length !== 8) return alert("CEP inválido. Digite 8 números.");

    try {
      const resposta = await fetch("https://viacep.com.br/ws/${cep}/json/");
      const dados = await resposta.json();

      if (dados.erro) {
        alert("CEP não encontrado!");
        return;
      }

      document.getElementById("rua").value = dados.logradouro || "";
      document.getElementById("bairro").value = dados.bairro || "";
      document.getElementById("cidade").value = dados.localidade || "";
      document.getElementById("estado").value = dados.uf || "";
    } catch (e) {
      alert("Erro ao buscar o endereço. Tente novamente.");
      console.error(e);
    }
  });

  // 💾 Salvar dados no LocalStorage ao enviar o formulário
  form.addEventListener("submit", e => {
    e.preventDefault();
    campos.forEach(campo => {
      localStorage.setItem(campo, document.getElementById(campo).value);
    });
    alert("Dados salvos com sucesso!");
  });
});