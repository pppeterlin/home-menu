<template>
  <div class="about">
    <h1>This is an about page</h1>
  </div>
</template>

<style>
.about {
  max-width: 800px;
  margin: 0 auto;
  padding-top: 1rem; /* 為頂部標題留出空間 */
  padding-bottom: 80px; /* 為底部導航留出空間 */
}

@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
