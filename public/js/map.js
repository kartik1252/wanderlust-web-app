document.addEventListener("DOMContentLoaded", async function () {

    const location = document.getElementById("map").dataset.location;

    try {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`
        );

        const data = await response.json();

        if (data.length === 0) {
            document.getElementById("map").innerHTML = "Location not found";
            return;
        }

        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lon);

        const map = L.map("map").setView([lat, lng], 12);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            
        }).addTo(map);

        L.marker([lat, lng])
            .addTo(map)
            .bindPopup(location)
            .openPopup();

    } catch (err) {
        console.error(err);
    }
});