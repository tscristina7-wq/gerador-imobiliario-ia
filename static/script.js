function gerarAnuncio() {
    const tipo = document.querySelector('input[name="tipo"]:checked')?.value;
    const quartos = document.querySelector('input[name="quartos"]:checked')?.value;
    const extras = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
        .map(e => e.value);
    const info = document.getElementById("descricao").value.trim();

    if (!tipo || !quartos) {
        alert("Selecione o tipo do imóvel e a quantidade de quartos.");
        return;
    }

    let texto = `Apartamento para ${tipo} com ${quartos} dormitório`;
    if (quartos > 1) texto += "s";
    texto += ".";

    if (extras.length) {
        texto += ` O imóvel possui ${extras.join(" e ")}.`;
    }

    texto += `\n\nO apartamento oferece ambientes bem distribuídos, boa iluminação natural e uma planta funcional, ideal para quem busca conforto e praticidade no dia a dia.\n\n`;

    if (info) {
        texto += `Detalhes adicionais:\n${info}\n\n`;
    }

    const ctaSelecionado = document.querySelector('input[name="cta"]:checked')?.value
        || "Clique e receba mais informações";

    texto += `👉 ${ctaSelecionado}`;

    document.getElementById("legendaFinal").value = texto;
}

function copiarLegenda() {
    navigator.clipboard.writeText(
        document.getElementById("legendaFinal").value
    );
    alert("Legenda copiada!");
}

function enviarWhats() {
    const texto = document.getElementById("legendaFinal").value;
    window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank");
}

document.getElementById("fotos").addEventListener("change", function () {
    const galeria = document.getElementById("galeriaFotos");
    galeria.innerHTML = "";

    Array.from(this.files).forEach(file => {
        const img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        galeria.appendChild(img);
    });
});
