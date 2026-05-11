fetch('../proses/proses_kritik.php', {
    method: 'POST',
    body: new FormData(form)
})
.then(res => res.text())
.then(() => {
    Swal.fire({
        title: "Terima kasih!",
        text: "Masukan kamu sudah kami terima 🙌",
        icon: "success",
        background: "#1a1a1a",
        color: "#fff",
        confirmButtonColor: "#b6895b"
    });

    form.reset();

    if (namaInput && user) {
        namaInput.value = user;
    }
});