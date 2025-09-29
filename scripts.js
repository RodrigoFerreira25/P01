const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")
const currencyChange = document.querySelector(".currency-change")


function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")

    const dolarToday = 5.35
    const euroToday = 6.25
    const libraToday = 7.19
    const bitcoinToday = 587.106
    const ieneToday = 0.036
    const realToday = 1

    let valueReal = 0

    // ----------- CONVERTER DE QUALQUER MOEDA PARA REAL ------------
    if (currencyChange.value == "real") {
        valueReal = inputCurrencyValue * realToday
    }

    if (currencyChange.value == "dolar") {
        valueReal = inputCurrencyValue * dolarToday
    }

    if (currencyChange.value == "euro") {
        valueReal = inputCurrencyValue * euroToday
    }

    if (currencyChange.value == "libra") {
        valueReal = inputCurrencyValue * libraToday
    }

    if (currencyChange.value == "bitcoin") {
        valueReal = inputCurrencyValue * bitcoinToday
    }

    if (currencyChange.value == "iene") {
        valueReal = inputCurrencyValue * ieneToday
    }

     // ----------- EXIBIR O VALOR DIGITADO NA MOEDA DE ORIGEM ------------
    if (currencyChange.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputCurrencyValue)
    }

    if (currencyChange.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue)
    }

    if (currencyChange.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue)
    }

    if (currencyChange.value == "libra") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("uk-UK", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue)
    }

    if (currencyChange.value == "bitcoin") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputCurrencyValue)
    }

    if (currencyChange.value == "iene") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("ja-JP", {
            style: "currency",
            currency: "JPY"
        }).format(inputCurrencyValue)
    }

    // ----------- CONVERTER DE REAL PARA A MOEDA DESTINO ------------
    if (currencySelect.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(valueReal / dolarToday)
    }

    if (currencySelect.value == "euro") {
        currencyValueConverted.innerHTML = Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(valueReal / euroToday)
    }

    if (currencySelect.value == "libra") {
        currencyValueConverted.innerHTML = Intl.NumberFormat("uk-UK", {
            style: "currency",
            currency: "GBP"
        }).format(valueReal / libraToday)
    }

    if (currencySelect.value == "bitcoin") {
        currencyValueConverted.innerHTML = Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(valueReal / bitcoinToday)
    }

    if (currencySelect.value == "iene") {
        currencyValueConverted.innerHTML = Intl.NumberFormat("jp-JP", {
            style: "currency",
            currency: "JPY"
        }).format(valueReal / ieneToday)
    }

    if (currencySelect.value == "real") {
        currencyValueConverted.innerHTML = Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(valueReal / realToday)
    }

}

//-----TROCA O NOME E A BANDEIRA DA MOEDA DA PARTE DE BAIXO
function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dólar Americano"
        currencyImage.src = "./assets/dolar.png"
    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/euro.png"
    }

    if (currencySelect.value == "libra") {
        currencyName.innerHTML = "Libra Esterlina"
        currencyImage.src = "./assets/libra.png"
    }

    if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin.png"
    }

    if (currencySelect.value == "iene") {
        currencyName.innerHTML = "Iene Japonês"
        currencyImage.src = "./assets/iene.png"
    }

    if (currencySelect.value == "real") {
        currencyName.innerHTML = "Real"
        currencyImage.src = "./assets/real.png"
    }

    convertValues()
}

//-----TROCA O NOME E A BANDEIRA DA MOEDA DA PARTE DE CIMA
function changeFlag() {
    const currencyName1 = document.getElementById("name-coin")
    const currencyImage1 = document.getElementById("currency-flag")

    if (currencyChange.value == "dolar") {
        currencyName1.innerHTML = "Dólar Americano"
        currencyImage1.src = "./assets/dolar.png"
    }

    if (currencyChange.value == "euro") {
        currencyName1.innerHTML = "Euro"
        currencyImage1.src = "./assets/euro.png"
    }

    if (currencyChange.value == "libra") {
        currencyName1.innerHTML = "Libra Esterlina"
        currencyImage1.src = "./assets/libra.png"
    }

    if (currencyChange.value == "bitcoin") {
        currencyName1.innerHTML = "Bitcoin"
        currencyImage1.src = "./assets/bitcoin.png"
    }

    if (currencyChange.value == "iene") {
        currencyName1.innerHTML = "Iene Japonês"
        currencyImage1.src = "./assets/iene.png"
    }

    if (currencyChange.value == "real") {
        currencyName1.innerHTML = "Real"
        currencyImage1.src = "./assets/real.png"
    }

    convertValues()
}

currencyChange.addEventListener("change", changeFlag)
currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)