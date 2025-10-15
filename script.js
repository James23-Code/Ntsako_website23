<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sliding Mobile Menu & Google Map</title>
  <style>
    /* Body style */
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
    }

    /* Mobile menu button */
    #menu-button {
      padding: 10px 20px;
      background-color: #007bff;
      color: white;
      border: none;
      cursor: pointer;
      position: fixed;
      top: 10px;
      left: 10px;
      z-index: 1001;
      border-radius: 5px;
    }

    /* Sliding menu styles */
    #menu {
      position: fixed;
      top: 0;
      left: -250px; /* hidden off-screen */
      width: 250px;
      height: 100%;
      background-color: #333;
      color: white;
      padding: 20px;
      box-shadow: 2px 0 5px rgba(0,0,0,0.3);
      transition: left 0.3s ease; /* smooth sliding */
      z-index: 1000;
    }

    #menu.active {
      left: 0; /* slide in */
    }

    #menu ul {
      list-style: none;
      padding: 0;
    }

    #menu li {
      margin: 20px 0;
      font-size: 18px;
    }

    /* Google Map */
    #map {
      height: 400px;
      width: 100%;
      margin-top: 60px; /* space for button */
    }
  </style>
</head>
<body>

  <!-- Mobile Menu Button -->
  <button id="menu-button" onclick="toggleMobileMenu()">☰ Menu</button>

  <!-- Sliding Mobile Menu -->
  <div id="menu">
    <ul>
      <li>Home</li>
      <li>About</li>
      <li>Services</li>
      <li>Contact</li>
    </ul>
  </div>

  <!-- Google Map -->
  <div id="map"></div>

  <!-- Scripts -->
  <script>
    // Mobile menu toggle
    function toggleMobileMenu() {
      document.getElementById("menu").classList.toggle("active");
    }

    // Google Map initialization
    function initMap() {
      const mapOptions = {
        center: { lat: 37.7749, lng: -122.4194 }, // San Francisco
        zoom: 12
      };

      const map = new google.maps.Map(document.getElementById("map"), mapOptions);

      // Marker at San Francisco
      const marker = new google.maps.Marker({
        position: { lat: 37.7749, lng: -122.4194 },
        map: map,
        title: "San Francisco"
      });
    }
  </script>

  <!-- Google Maps API -->
  <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap" async defer></script>

</body>
</html>
