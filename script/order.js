const bookingForm = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");
const pickupInput = document.querySelector("#pickup");
const locationButton = document.querySelector("#use-location");
const bookingMap = document.querySelector("#booking-map");
const rideDate = document.querySelector("#ride-date");

const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

rideDate.min = localToday;

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  bookingMessage.textContent = "Your trip details are ready. Online taxi booking is not connected yet.";
});

locationButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    bookingMessage.textContent = "Location access is not available in this browser.";
    return;
  }

  locationButton.disabled = true;
  locationButton.textContent = "Finding your location...";
  bookingMessage.textContent = "";

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      const lat = latitude.toFixed(5);
      const lon = longitude.toFixed(5);

      pickupInput.value = `Current location (${lat}, ${lon})`;
      bookingMap.src = `https://www.openstreetmap.org/export/embed.html?mlat=${lat}&mlon=${lon}&zoom=14`;
      bookingMap.title = "Interactive map centered on your current location";
      locationButton.disabled = false;
      locationButton.textContent = "Update my location";
      bookingMessage.textContent = "Your location has been added as the pickup point.";
    },
    () => {
      locationButton.disabled = false;
      locationButton.textContent = "Use my location";
      bookingMessage.textContent = "Could not access your location. Check browser permissions or enter the pickup address.";
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});
