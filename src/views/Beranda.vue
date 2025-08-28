<template>
    <div>
      <h1>Selamat datang {{ username }}, silakan bereksplorasi pada apa yang ada disini</h1>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        username: 'Guest',
      };
    },
    mounted() {
      const user = JSON.parse(localStorage.getItem('user'));
      if (user && user.username) {
        this.username = user.username;
      }
    },
  };
  </script>
  