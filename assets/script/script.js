document.addEventListener('DOMContentLoaded', function () {

    // =========================
    // AMBIL ELEMEN
    // =========================
    const modal = document.getElementById('loginModal');
    const closeBtn = document.querySelector('.close-btn');
    const loginBtnSidebar = document.querySelector('.btn-login-sidebar');

    const usernameInput = document.getElementById('username');
    const rememberCheckbox = document.getElementById('remember');

    const userSidebar = document.getElementById('user-sidebar');
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const closeSidebarBtn = document.getElementById('close-user-sidebar');

    const sidebarLoginSection = document.getElementById('sidebar-login-section');
    const sidebarProfileSection = document.getElementById('sidebar-profile-section');
    const sidebarUsername = document.getElementById('sidebar-username');
    const logoutBtnSidebar = document.getElementById('logout-btn-sidebar');
    const menuAdmin = document.getElementById('menu-admin');

    // =========================
    // COOKIE
    // =========================
    function setCookie(name, value, days) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + value + expires + "; path=/";
    }

    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i=0;i < ca.length;i++) {
            let c = ca[i];
            while (c.charAt(0)==' ') c = c.substring(1);
            if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
        }
        return null;
    }

    // =========================
    // 1. CEK STATUS LOGIN
    // =========================
    function checkLoginStatus() {
        const loggedInUser = localStorage.getItem('loggedInUser');

        if (loggedInUser) {
            if (sidebarLoginSection) sidebarLoginSection.style.display = 'none';
            if (sidebarProfileSection) sidebarProfileSection.style.display = 'block';
            if (logoutBtnSidebar) logoutBtnSidebar.style.display = 'block';
            if (sidebarUsername) sidebarUsername.innerText = loggedInUser;

            if (menuAdmin) {
                menuAdmin.style.display =
                    (loggedInUser.toLowerCase() === 'admin') ? 'block' : 'none';
            }
        } else {
            if (sidebarLoginSection) sidebarLoginSection.style.display = 'block';
            if (sidebarProfileSection) sidebarProfileSection.style.display = 'none';
            if (logoutBtnSidebar) logoutBtnSidebar.style.display = 'none';
            if (menuAdmin) menuAdmin.style.display = 'none';
            if (sidebarUsername) sidebarUsername.innerText = 'User';
        }
    }

    checkLoginStatus();

    // =========================
    // 2. REMEMBER ME 
    // =========================
    if (usernameInput && rememberCheckbox) {
        const cookieUser = getCookie("username");

        if (cookieUser) {
            usernameInput.value = cookieUser;
            rememberCheckbox.checked = true;
        } else if (localStorage.getItem('savedUsername')) {
            usernameInput.value = localStorage.getItem('savedUsername');
            rememberCheckbox.checked = true;
        }
    }

    // =========================
    // 3. SIDEBAR
    // =========================
    if (hamburgerMenu && userSidebar) {
        hamburgerMenu.addEventListener('click', () => {
            userSidebar.classList.add('active');
        });
    }

    if (closeSidebarBtn && userSidebar) {
        closeSidebarBtn.addEventListener('click', () => {
            userSidebar.classList.remove('active');
        });
    }

    // =========================
    // 4. LOGIN BUTTON SIDEBAR
    // =========================
    if (loginBtnSidebar) {
        loginBtnSidebar.addEventListener('click', function (e) {
            if (modal) {
                e.preventDefault();
                if (userSidebar) userSidebar.classList.remove('active');
                modal.style.display = 'flex';
            }
        });
    }

    // =========================
    // 5. MODAL CLOSE
    // =========================
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', function () {
            modal.style.display = 'none';
        });

        window.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // =========================
    // 6. LOGIN (HANYA COOKIE, TIDAK MENGGANGGU PHP)
    // =========================
    const loginForm = document.querySelector('#loginModal form');

    if (loginForm && usernameInput) {
        loginForm.addEventListener('submit', function () {

            const username = usernameInput.value.trim();

            if (rememberCheckbox && rememberCheckbox.checked) {
                setCookie("username", username, 7);
                localStorage.setItem('savedUsername', username);
            } else {
                localStorage.removeItem('savedUsername');
                setCookie("username", "", -1);
            }
        });
    }

    // =========================
    // 7. LOGOUT
    // =========================
    if (logoutBtnSidebar) {
        logoutBtnSidebar.addEventListener('click', function (e) {
            e.preventDefault();

            Swal.fire({
                title: 'Yakin ingin keluar?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#ff4d4d',
                cancelButtonColor: '#333',
                confirmButtonText: 'Ya, Logout',
                cancelButtonText: 'Batal',
                background: '#1a1a1a',
                color: '#ffffff'
            }).then((result) => {
                if (result.isConfirmed) {

                    localStorage.removeItem('loggedInUser');
                    checkLoginStatus();

                    if (userSidebar) userSidebar.classList.remove('active');

                    Swal.fire({
                        title: 'Berhasil Logout!',
                        icon: 'success',
                        background: '#1a1a1a',
                        color: '#ffffff',
                        confirmButtonColor: '#b6895b'
                    });
                }
            });
        });
    }

});