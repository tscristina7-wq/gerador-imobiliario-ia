async function gerar() {
    const descricao = document.getElementById("descricao").value;
    const inputFotos = document.getElementById("fotos");
    const fotos = Array.from(inputFotos.files);

    let fotosHTML = "";

    if (fotos.length > 0) {
        const capaURL = URL.createObjectURL(fotos[0]);

        fotosHTML = `
        <div class="card">
            <div class="foto-principal">
                <img src="${capaURL}">
            </div>
        `;

        if (fotos.length > 1) {
            fotosHTML += `<div class="grid-secundario">`;
            fotos.slice(1).forEach(foto => {
                const url = URL.createObjectURL(foto);
                fotosHTML += `<img src="${url}">`;
            });
            fotosHTML += `</div>`;
        }

        fotosHTML += `</div>`;
    }

    document.getElementById("resultado").innerHTML =
        "<div class='card'>Gerando anúncio...</div>";

    const resposta = await fetch("/gerar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ descricao })
    });

    const data = await resposta.json();

    let html = `
        ${fotosHTML}
        <div class="card">
            <h3 contenteditable="true">${data.titulo}</h3>
            <p contenteditable="true">${data.descricao}</p>
        </div>
    `;

    for (const categoria in data.ctas) {
        html += `<div class="card ctas"><strong>${categoria.toUpperCase()}</strong><br>`;
        data.ctas[categoria].forEach(cta => {
            html += `<span class="cta" onclick="copiarCTA('${cta}')">${cta}</span>`;
        });
        html += `</div>`;
    }

    document.getElementById("resultado").innerHTML = html;
}

function copiarCTA(texto) {
    navigator.clipboard.writeText(texto);
    alert("CTA copiada!");
}
