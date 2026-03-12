<template>
  <div class="flex flex-col items-center select-none">
    <svg
      width="380"
      height="160"
      viewBox="0 0 380 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="w-auto transition-transform hover:scale-105 duration-500"
    >
      <defs>
        <!-- Luxury Gold Gradient matching the metallic sheen of NM -->
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#C29231" />
          <stop offset="25%" stop-color="#FCEBA0" />
          <stop offset="50%" stop-color="#DCAE4B" />
          <stop offset="75%" stop-color="#FAE897" />
          <stop offset="100%" stop-color="#C29231" />
        </linearGradient>
      </defs>
      
      <!-- G in Solid Purple -->
      <text
        x="160"
        y="88"
        class="gnm-letter"
        fill="#8A0B82"
        text-anchor="end"
        letter-spacing="-3"
      >G</text>
      
      <!-- NM in Shiny Gold -->
      <text
        x="166"
        y="88"
        class="gnm-letter"
        fill="url(#goldGradient)"
        text-anchor="start"
        letter-spacing="-3"
      >NM</text>

      <!-- Black Pill Container -->
      <rect
        x="30"
        y="102"
        width="320"
        height="28"
        rx="14"
        fill="#2A2A2A"
      />
      
      <!-- Text inside Pill -->
      <text
        x="190"
        y="122"
        class="pill-text"
        text-anchor="middle"
        letter-spacing="0.5"
      >Génération Nouveaux Managers</text>

      <!-- Italic Serif Subtitle -->
      <text
        x="190"
        y="152"
        class="sub-text"
        text-anchor="middle"
        letter-spacing="0.5"
      >IT Engineering &amp; Solutions</text>
    </svg>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;900&display=swap');

.gnm-letter {
  font-family: 'Montserrat', 'Arial Black', sans-serif;
  font-weight: 900;
  font-size: 95px;
}
.pill-text {
  font-family: 'Montserrat', 'Arial', sans-serif;
  font-weight: 400;
  font-size: 14.5px;
  fill: #FFFFFF;
}
.sub-text {
  font-family: 'Georgia', 'Times New Roman', serif;
  font-style: italic;
  font-weight: bold;
  font-size: 18px;
  fill: #333333;
}
</style>
