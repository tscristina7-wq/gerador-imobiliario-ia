from flask import Flask, render_template, request
import os

app = Flask(__name__)
app.config["UPLOAD_FOLDER"] = "static/uploads"

if not os.path.exists(app.config["UPLOAD_FOLDER"]):
    os.makedirs(app.config["UPLOAD_FOLDER"])

CTAS = {
    "whatsapp": [
        "Fale comigo agora no WhatsApp",
        "Clique e receba mais informações",
        "Atendimento rápido via WhatsApp"
    ],
    "urgencia": [
        "Últimas unidades disponíveis",
        "Oportunidade por tempo limitado",
        "Agende sua visita hoje"
    ],
    "investidor": [
        "Excelente opção para renda",
        "Ótimo potencial de valorização",
        "Ideal para investimento seguro"
    ],
    "emocional": [
        "Seu novo lar começa aqui",
        "Mais conforto para sua família",
        "Viva com qualidade todos os dias"
    ]
}

@app.route("/", methods=["GET", "POST"])
def index():
    legenda = ""
    fotos = []
    cta_escolhida = ""
    drive_link = ""

    if request.method == "POST":
        tipo = request.form.get("tipo")
        quartos = request.form.get("quartos")
        sacada = request.form.get("sacada")
        suite = request.form.get("suite")
        info = request.form.get("info")
        drive_link = request.form.get("drive")
        cta_escolhida = request.form.get("cta_texto")

        caracteristicas = []
        if quartos:
            caracteristicas.append(quartos)
        if sacada:
            caracteristicas.append("sacada")
        if suite:
            caracteristicas.append("suíte")

        legenda = f"""Apartamento para {tipo.lower()}, com {', '.join(caracteristicas)}.

Ambientes bem distribuídos, boa iluminação natural e excelente localização.
Ideal para quem busca conforto, praticidade e qualidade de vida.

{info}
"""

        if drive_link:
            legenda += f"\n📸 Fotos completas do imóvel:\n{drive_link}"

        if cta_escolhida:
            legenda += f"\n\n👉 {cta_escolhida}"

        arquivos = request.files.getlist("fotos")
        for file in arquivos:
            if file.filename:
                caminho = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
                file.save(caminho)
                fotos.append(file.filename)

    return render_template(
        "index.html",
        legenda=legenda,
        fotos=fotos,
        ctas=CTAS
    )

if __name__ == "__main__":
    app.run(debug=True)
