<?php
session_start();
session_destroy();

echo "<script>
localStorage.removeItem('loggedInUser');
window.location.href='../pages/login.php';
</script>";
exit;
?>