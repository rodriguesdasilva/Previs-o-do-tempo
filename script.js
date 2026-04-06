let chaveIa = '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'


async function cliqueiNoBotao() {
    let cidade = document.querySelector('.input-cidade').value
    let caixa = document.querySelector('.caixa-media')
    let chave = '7d0fb65cc5253b034e7fff4b3a1a94d2'
    let endereco = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chave}&units=metric&lang=pt_br`

    let respostaServidor = await fetch(endereco)
    let dadosJson = await respostaServidor.json()

    caixa.innerHTML = `
    
        <h2 class="cidade">${dadosJson.name}</h2>
        <p class="tempo">${Math.floor(dadosJson.main.temp)} °C</p>
        <img class="image" src=" https://openweathermap.org/payload/api/media/file/${dadosJson.weather[0].icon}.png" alt="">
        <p class="humidade">Umidade: ${dadosJson.main.humidity}%</p>
        <button class="botao-ia" onclick="pedirSugestao()">Sugestão da IA</button>        <p class="resposta-ia">Resposta da IA</p>
    
    `

}

function detectaVoz() {
    let reconheciVoz = new window.webkitSpeechRecognition()
    reconheciVoz.lang = 'pt-BR'
    reconheciVoz.start()

    reconheciVoz.onresult = function (evento) {
        let textoTranscrito = evento.results[0][0].transcript
        document.querySelector('.input-cidade').value = textoTranscrito
        cliqueiNoBotao()

    }


}

async function pedirSugestao() {
    let temperatura = document.querySelector('.tempo').textContent
    let humidade = document.querySelector('.humidade').textContent
    let cidade = document.querySelector('.cidade').textContent

    let resposta = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + chaveIa,
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    "role": "user",
                    "content": `Me dê sugestão de qual roupa usar hoje. Estou na cidade de ${cidade}, a temperatura atual é: ${temperatura} e a umidade está em: ${humidade}.
                    Me dê sugestões em 2 frases curtas

                    `
                },
            ]
        })

    })

    let dados = await resposta.json()
    document.querySelector('.resposta-ia').innerHTML = dados.choices[0].message.content
    
}
