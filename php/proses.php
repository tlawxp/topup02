<?php
// Periksa apakah form disubmit
if (isset($_POST['submit'])) {
  // Lakukan pemrosesan data di sini (misal: cek login)

   // Pengalihan ke halaman tujuan
  header("Location: ../templates/topup.html");
    
  // PENTING: Hentikan skrip setelah redirect
  exit(); 
}

?>