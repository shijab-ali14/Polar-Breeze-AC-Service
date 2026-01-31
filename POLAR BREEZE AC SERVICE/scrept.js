// ===== pre loader =====

const preLoaderContainer = document.querySelector('.pre-loader-container');
    // console.log(preLoaderContainer)

        window.addEventListener('load', () =>{
            preLoaderContainer.style.display= 'none';
        })

// Nav Mobile Menu 

const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');

        hamburger.addEventListener('click', () => {
            // Toggle active class for menu and hamburger animation
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when a link is clicked (optional but good for UX)
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });


// ===== contact =====

// Logic for Floating labels and Custom Dropdowns
    document.querySelectorAll('.custom-select').forEach(select => {
        const text = select.querySelector('.selected-text');
        const options = select.querySelectorAll('li');

        select.addEventListener('click', () => select.classList.toggle('active'));

        options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                text.innerText = option.innerText;
                select.classList.remove('active');
                select.classList.add('has-value');
            });
        });
    });

    // Close dropdowns on outside click
    window.onclick = (e) => {
        if (!e.target.closest('.custom-select')) {
            document.querySelectorAll('.custom-select').forEach(s => s.classList.remove('active'));
        }
    };

    // Form Submission check
    document.getElementById('bookingForm').onsubmit = function(e) {
        if (!this.checkValidity()) {
            e.preventDefault();
            alert("Please correct the errors in the form before submitting.");
        } else {
            alert("Booking request sent successfully!");
        }
    };