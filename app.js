async function api(){
    let r = document.getElementById("input").value
    const api = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${r}&count=1`)
    const json = await api.json()
    console.log(json.results[0])
    const latitude = json.results[0].latitude
    const longitude = json.results[0].longitude
    console.log(latitude, longitude)
    const api2 = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,windspeed_10m&timezone=auto`)
    const json2 = await api2.json()
    document.getElementById("temperature").textContent = json2["current"]["temperature_2m"]
    document.getElementById("windspeed").textContent = json2["current"]["windspeed_10m"]
}

function search(){
    const btn = document.getElementById("btn")
    btn.addEventListener("click", api)
}

search()
