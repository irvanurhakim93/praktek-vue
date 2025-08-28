<template>
     <div class="login-container">
        <h1>Selamat datang,mari login dulu disini</h1>
        <form @submit.prevent="login">
        <p v-if="error" style="color: red; margin-top: 10px;">{{ error }}</p>
        <input type="text" name="username" id="username" class="form-control" v-model="username" placeholder="Masukkan username">
        <input type="password" name="password" id="password" class="form-control" v-model="password" placeholder="Masukkan Password">
        <button type="submit" class="btn-login">Login</button>
    </form>
    </div>
</template>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  text-align: center;
}

.form-control {
  width: 100%;
  padding: 10px;
  margin-top: 20px;
  box-sizing: border-box;
  font-size: 16px;
}

.btn-login {
  width: 100%;
  padding: 10px;
  margin-top: 20px;
  background-color: #007bff; /* warna biru */
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}

.btn-login:hover {
  background-color: #0056b3; /* warna biru lebih gelap saat hover */
}
</style>

<script>
import axios from 'axios';
import Swal from 'sweetalert2';
export default {
    data() {
        return {
            username: "",
            password: "",
            showPassword: false,
            error: null,
            rememberMe: false,
        };
    },
    mounted(){
        console.log("Halaman login termuat");
    },
    methods: {
        togglePasswordVisibility() {
            this.showPassword = !this.showPassword;
        },
        async login() {
            if (!this.username || !this.password) {
                this.error = "Username and password are required.";
                return;
            }

            try {
                const response = await axios.post(`http://127.0.0.1:8004/login`, {
                    username: this.username,
                    password: this.password,
                });

                if (response.data.success) {
                    localStorage.setItem("token", response.data.token);
                    localStorage.setItem("user", JSON.stringify(response.data.user));
                    console.log("TOKEN SAAT LOGIN:", response.data.token);
                    Swal.fire({
                        text: "Login Berhasil",
                        icon: "success",
                        timer: 2000,
                        showConfirmButton: false,
                    }).then(() => {
                        // this.$router.push({ path: "/beranda" });
                        // console.log("beranda");
                        window.location.replace('/beranda');
                        // this.$router.replace({ name: "beranda" })
                        // .then(() => {
                        //     console.log("✅ Redirect berhasil ke /beranda");
                        // })
                        // .catch((err) => {
                        //     console.error("❌ Redirect gagal:", err);
                        // });


                        // this.$router.push({ name: "beranda" });


                    });
                } else {
                    this.error = response.data.message || "Login failed.";
                }
            } catch (err) {
                console.error('Penyebab login error :', err);
                this.error = err.response?.data?.message || "An unexpected error occurred.";
            }
        },
    },
};
</script>