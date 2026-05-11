<?php
include '../config/koneksi.php';

$nama = $_POST['nama'];
$email = $_POST['email'];
$kategori = $_POST['kategori'];
$pesan = $_POST['pesan'];

$query = "INSERT INTO kritik_saran (nama,email,kategori,pesan)
          VALUES ('$nama','$email','$kategori','$pesan')";

$conn->query($query);

echo "sukses";
?>