<?php
session_start();
include '../config/koneksi.php';

$username = $_POST['username'];
$password = $_POST['password'];

$query = "SELECT * FROM users WHERE username='$username' OR email='$username' LIMIT 1";
$result = $conn->query($query);

function showAlert($title, $text, $icon, $redirect) {
    echo "
    <!DOCTYPE html>
    <html>
    <head>
        <script src='https://cdn.jsdelivr.net/npm/sweetalert2@11'></script>
    </head>
    <body style='background:#000;'>
    <script>
        Swal.fire({
            title: '$title',
            text: '$text',
            icon: '$icon',

            background: '#1a1a1a',
            color: '#ffffff',

            confirmButtonColor: '#b6895b',
            confirmButtonText: 'OK',

            allowOutsideClick: false
        }).then(() => {
            window.location.href = '$redirect';
        });
    </script>
    </body>
    </html>
    ";
    exit;
}

if ($result->num_rows === 1) {

    $user = $result->fetch_assoc();

    if ($user['password'] == $password) {

        $_SESSION['user'] = $user['username'];
        $_SESSION['role'] = $user['role'];

        echo "
        <!DOCTYPE html>
        <html>
        <head>
            <script src='https://cdn.jsdelivr.net/npm/sweetalert2@11'></script>
        </head>
        <body style='background:#000;'>
        <script>
            localStorage.setItem('loggedInUser', '".$user['username']."');

            Swal.fire({
                title: 'Berhasil',
                text: 'Login berhasil',
                icon: 'success',

                background: '#1a1a1a',
                color: '#ffffff',

                confirmButtonColor: '#b6895b',
                confirmButtonText: 'OK',

                allowOutsideClick: false
            }).then(() => {
                window.location.href = '../pages/user/index.html';
            });
        </script>
        </body>
        </html>
        ";
        exit;

    } else {
        showAlert('Login gagal', 'Password salah', 'error', '../pages/user/index.html');
    }

} else {
    showAlert('Login gagal', 'User tidak ditemukan', 'error', '../pages/user/index.html');
}
?>