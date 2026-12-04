(function () {
    const currentPage = window.location.pathname.split('/').pop();
    const aboutHref = currentPage === '' || currentPage === 'index.html'
        ? '#about'
        : 'index.html#about';
    const offersHref = currentPage === '' || currentPage === 'index.html'
        ? '#offers'
        : 'index.html#offers';
    const servicesHref = currentPage === '' || currentPage === 'index.html'
        ? '#services'
        : 'index.html#services';
    const faqsHref = currentPage === '' || currentPage === 'index.html'
        ? '#faqs'
        : 'index.html#faqs';

    const header = `
        <div class="top-bar">
            <div class="contact-info">
                <span><img src="images/email-icon.png" alt="Email"> <a href="mailto:enquiry@shasmehandi.com">enquiry@shasmehandi.com</a></span>
                <span><img src="images/phone-icon.png" alt="Phone"> <a href="tel:+918015458625">+91 8015458625</a></span>
            </div>
            <div class="social-icons">
                <a href="https://www.facebook.com/profile.php?id=100010412763850&amp;ref=NONE_ig_profile_actions_follow" target="_blank"><img src="images/facebook-icon.png" alt="Facebook"></a>
                <a href="https://www.instagram.com/shasmehandi_aisha" target="_blank"><img src="images/instagram-icon.png" alt="Instagram"></a>
                <a href="https://wa.me/918015458625" target="_blank"><img src="images/whatsapp-icon.png" alt="WhatsApp"></a>
                <a href="https://www.youtube.com/@shasmehandi9004" target="_blank"><img src="images/youtube-icon.png" alt="YouTube"></a>
            </div>
        </div>
        <header>
            <div class="logo">
                <img src="images/ShasMehandiLogo_Trans.png" alt="Shas Mehandi Logo" class="logo-img">
            </div>
            <nav>
                <div class="hamburger" id="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <ul class="menu" id="menu">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="gallery.html">Gallery</a></li>
                    <li><a href="${offersHref}">Offers</a></li>
                    <li><a href="${servicesHref}">Services</a></li>
                    <li><a href="${aboutHref}">About</a></li>
                    <li><a href="${faqsHref}">FAQs</a></li>
                    <li><a href="contact.html">Contact Us</a></li>
                </ul>
                <a href="contact.html" class="book-btn">Book Appointment</a>
            </nav>
        </header>`;

    const footer = `
        <footer>
            <div class="footer-content">
                <div class="footer-column">
                    <h4>About Us</h4>
                    <p>Shas Mehandi - Henna by Aisha offers bridal mehndi, party designs, and mehndi classes. Get in touch to discuss designs, packages, and availability for your event.</p>
                </div>
                <div class="footer-column">
                    <h4>Useful Links</h4>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="gallery.html">Gallery</a></li>
                        <li><a href="${aboutHref}">About</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h4>Get in Touch</h4>
                    <p>Phone: <a href="tel:+918015458625">+91 8015458625</a></p>
                    <p>Email: <a href="mailto:enquiry@shasmehandi.com">enquiry@shasmehandi.com</a></p>
                </div>
                <div class="footer-column">
                    <h4>Follow Our Work</h4>
                    <p>See henna designs and updates on Instagram.</p>
                    <p><a href="https://www.instagram.com/shasmehandi_aisha" target="_blank" rel="noopener noreferrer">Follow @shasmehandi_aisha</a></p>
                </div>
            </div>
            <p>&copy; 2026 Shas Mehandi. All rights reserved.</p>
        </footer>`;

    const headerPlaceholder = document.getElementById('site-header');
    const footerPlaceholder = document.getElementById('site-footer');

    if (!headerPlaceholder || !footerPlaceholder) {
        throw new Error('Shared site layout placeholders are missing.');
    }

    headerPlaceholder.outerHTML = header;
    footerPlaceholder.outerHTML = footer;
})();
