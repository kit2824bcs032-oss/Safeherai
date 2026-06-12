const btn = document.getElementById("sosBtn");
const status = document.getElementById("status");

btn.addEventListener("click", () => {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition((position) => {

            let lat = position.coords.latitude;
            let lon = position.coords.longitude;

            status.innerHTML =
            `🚨 Emergency Alert Sent!<br>
            Latitude: ${lat}<br>
            Longitude: ${lon}`;

            alert("Emergency Alert Activated!");

        });

    } else {
        status.innerHTML = "Location not supported";
    }
});