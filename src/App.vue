<script setup>
import { ref, onMounted } from 'vue';
import {useRouter, RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import Swal from 'sweetalert2';
import axios from "axios";

const router = useRouter();
const isLoggedIn = ref(false);

const logout = () => {
  Swal.fire({
        text: 'Apakah anda yakin ingin keluar ?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ya, Keluar',
        cancelButtonText: 'Batal',
        reverseButtons: true
      }).then((result) => {
        if (result.isConfirmed) {
          // Proses logout jika user menekan tombol "Yes, logout"
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          const response = axios.post(`http://127.0.0.1:8004/logout`, {
          });
          // this.$router.replace('/login'); // Ganti dengan route yang sesuai untuk login
          window.location.replace('/login');
        }
      });
};

onMounted(() => {
  // Cek token di localStorage
  const token = localStorage.getItem('token');
  isLoggedIn.value = !!token;
});


</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/halo">Halo</RouterLink>
        <template v-if="!isLoggedIn">
        <RouterLink to="/login">Login</RouterLink>
      </template>
      <template v-else>
        <a href="#" @click.prevent="logout">Logout</a>
      </template>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
