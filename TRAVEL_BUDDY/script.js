// script.js
let map;
let userMarker;
let activityMarkers = [];
const activities = [];

function initMap() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const userLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };

      map = new google.maps.Map(document.getElementById("map"), {
        center: userLocation,
        zoom: 14
      });

      userMarker = new google.maps.Marker({
        position: userLocation,
        map: map,
        title: "You are here",
        icon: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
      });

      renderActivities();
    });
  } else {
    alert("Geolocation is not supported by your browser.");
  }
}

document.getElementById("activityForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("activityTitle").value;
  const description = document.getElementById("activityDescription").value;
  const time = document.getElementById("activityTime").value;
  const limit = document.getElementById("participantLimit").value;

  const lat = userMarker.getPosition().lat();
  const lng = userMarker.getPosition().lng();

  const newActivity = { title, description, time, limit, lat, lng };
  activities.push(newActivity);

  renderActivities();
  document.getElementById("activityForm").reset();
});

function renderActivities() {
  const activityList = document.getElementById("activityList");
  activityList.innerHTML = "";

  activityMarkers.forEach(marker => marker.setMap(null));
  activityMarkers = [];

  activities.forEach(activity => {
    const activityCard = document.createElement("div");
    activityCard.className = "card p-3";
    activityCard.innerHTML = `
      <h5>${activity.title}</h5>
      <p>${activity.description}</p>
      <p><strong>Time:</strong> ${new Date(activity.time).toLocaleString()}</p>
      <p><strong>Limit:</strong> ${activity.limit}</p>
    `;
    activityList.appendChild(activityCard);

    const marker = new google.maps.Marker({
      position: { lat: activity.lat, lng: activity.lng },
      map: map,
      title: activity.title
    });
    activityMarkers.push(marker);
  });
}
