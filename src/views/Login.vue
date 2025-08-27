<template>
     <div class="login-container">
        <h1>Selamat datang,mari login dulu disini</h1>
        <form action="">
        <input type="text" name="" id="" class="form-control" placeholder="Masukkan username">
        <input type="password" name="" id="" class="form-control" placeholder="Masukkan Password">
        <button type="button" class="btn-login">Login</button>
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