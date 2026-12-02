document.addEventListener("DOMContentLoaded", () => {

    const clientSection = document.querySelector(".client-section");

    if (clientSection && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        clientSection.classList.add("reveal-ready");

        const clientObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    clientSection.classList.add("is-visible");
                } else {
                    clientSection.classList.remove("is-visible");
                }

            });

        }, {
            threshold: 0.15
        });

        clientObserver.observe(clientSection);
    }


    // Countdown section 
    const countdownWrapper = document.querySelector(".countdown-section-wrapper");

    if (countdownWrapper) {

        const launchDate = new Date("November 16, 2027 00:00:00").getTime();
        const updateDigits = (selector, value, minDigits) => {
            const container = countdownWrapper.querySelector(selector);
            if (!container) return;
            const strValue = String(value).padStart(minDigits, '0');

            container.innerHTML = strValue
                .split('')
                .map(digit => `<div class="digit">${digit}</div>`)
                .join('');
        };

        const startCountdown = () => {
            const now = new Date().getTime();
            const distance = launchDate - now;

            if (distance <= 0) {
                updateDigits('.days', 0, 3);
                updateDigits('.hours', 0, 2);
                updateDigits('.minutes', 0, 2);
                updateDigits('.seconds', 0, 2);

                clearInterval(timerInterval);
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            updateDigits('.days', days, 3);
            updateDigits('.hours', hours, 2);
            updateDigits('.minutes', minutes, 2);
            updateDigits('.seconds', seconds, 2);
        };

        startCountdown();

        const timerInterval = setInterval(startCountdown, 1000);
        const countdownSection = countdownWrapper.closest(".countdown-section");

        if (countdownSection) {
            const countdownObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        countdownWrapper.classList.add("is-visible");
                    } else {
                        countdownWrapper.classList.remove("is-visible");
                    }
                });
            }, { threshold: 0.2 });

            countdownObserver.observe(countdownSection);
        }
    }


    // Feature section   
    const featureSection = document.querySelector(".feature-section");

    if (featureSection) {

        const featureElements = featureSection.querySelectorAll(
            ".feature-section-title, .feature-row-one, .feature-row-two, .feature-row-three"
        );

        const featureObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("animate-in");
                } else {
                    entry.target.classList.remove("animate-in");
                }

            });

        }, {
            threshold: 0.05
        });

        featureElements.forEach((element) => {
            featureObserver.observe(element);
        });

    }


    // left right section
    const revealSection = document.querySelector(".js-scroll-reveal");

    if (revealSection) {

        revealSection.classList.add("reveal-ready");

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    revealSection.classList.add("is-visible");
                } else {
                    revealSection.classList.remove("is-visible");
                }

            });

        }, {
            threshold: 0,
            rootMargin: "0px 0px 150px 0px"
        });

        observer.observe(revealSection);

    }


    // Testimonial Section
    const testimonialSection = document.querySelector(".testimonial-section");

    if (testimonialSection) {

        const testimonialElements = testimonialSection.querySelectorAll(
            ".section-center-title span, .section-center-title h2, .section-center-title p, .testimonial-marquee-wrap, .states-list"
        );

        const testimonialObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("animate-in");
                } else {
                    entry.target.classList.remove("animate-in");
                }

            });

        }, {
            threshold: 0.05
        });

        testimonialElements.forEach((element) => {
            testimonialObserver.observe(element);
        });

    }



    // Access CTA Section
    const accessctaSection = document.querySelector(".access-cta-section");

    if (accessctaSection) {

        const accessctaElements = accessctaSection.querySelectorAll(
            ".access-cta-stop, .access-cta-middle, .access-cta-bottom"
        );

        const accessctaObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("animate-in");
                } else {
                    entry.target.classList.remove("animate-in");
                }

            });

        }, {
            threshold: 0.05
        });

        accessctaElements.forEach((element) => {
            accessctaObserver.observe(element);
        });

    }


    // Pricing section
    const pricingToggle = document.querySelector('.toggle');

    function rollPricingText(element, newText, reserveText, forceRoll = false) {
        let sizer = element.querySelector('.pricing-roll-sizer');
        let windowElement = element.querySelector('.pricing-roll-window');

        // First-time setup
        if (!sizer) {
            const originalText = element.textContent.trim();

            element.style.position = 'relative';

            sizer = document.createElement('span');
            sizer.className = 'pricing-roll-sizer';
            sizer.textContent = reserveText;

            windowElement = document.createElement('span');
            windowElement.className = 'pricing-roll-window';

            const track = document.createElement('span');
            track.className = 'pricing-roll-track';

            const oldLine = document.createElement('span');
            oldLine.className = 'pricing-roll-line';
            oldLine.textContent = originalText;

            const newLine = document.createElement('span');
            newLine.className = 'pricing-roll-line';
            newLine.textContent = originalText;

            track.append(oldLine, newLine);
            windowElement.appendChild(track);

            element.replaceChildren(sizer, windowElement);
        }

        const track = windowElement.querySelector('.pricing-roll-track');
        const lines = track.querySelectorAll('.pricing-roll-line');

        const currentText = lines[1].textContent;

        if (currentText === newText && !forceRoll) return;

        lines[0].textContent = currentText;
        lines[1].textContent = newText;

        track.classList.remove('animate');
        track.style.transform = 'translateY(0)';

        void track.offsetHeight;

        track.classList.add('animate');

        track.addEventListener('animationend', function () {
            lines[0].textContent = newText;
            lines[1].textContent = newText;

            track.classList.remove('animate');
            track.style.transform = 'translateY(0)';
        }, { once: true });
    }

    pricingToggle.addEventListener('click', function () {
        this.classList.toggle('active');

        const isAnnual = this.classList.contains('active');

        rollPricingText(
            document.getElementById('pricingPrice'),
            isAnnual ? '$15' : '$19',
            '$19'
        );

        rollPricingText(
            document.getElementById('pricingPriceContent'),
            '/month',
            '/month',
            true
        );

        rollPricingText(
            document.getElementById('pricingOffer'),
            isAnnual ? '$31/mo' : '$39/mo',
            '$39/mo'
        );

        rollPricingText(
            document.getElementById('pricingOfferBadge'),
            'Save 51%-Launch offer',
            'Save 51%-Launch offer',
            true
        );
    });


    const pricingSection = document.querySelector('.pricing-section');

    if (pricingSection) {

        const revealElements = pricingSection.querySelectorAll(
            '.pricing-center-title > *, .pricing-toggle, .pricing-item'
        );

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${index * 0.15}s`;
        });

        const pricingObserver = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                revealElements.forEach(element => {
                    element.classList.toggle('pricing-visible', entry.isIntersecting);
                });

            });

        }, {
            threshold: 0.15
        });

        pricingObserver.observe(pricingSection);
    }


    // FAQ section    
    const faqSection = document.querySelector('.faq-section');

    if (faqSection) {

        const revealElements = faqSection.querySelectorAll(
            '.faq-center-title > *, .accordion'
        );

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${index * 0.15}s`;
        });

        const faqObserver = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                revealElements.forEach(element => {
                    element.classList.toggle('faq-visible', entry.isIntersecting);
                });

            });

        }, {
            threshold: 0.15
        });

        faqObserver.observe(faqSection);
    }


    
// Featured section
    const featuredSection = document.querySelector('.featured-section');

    if (featuredSection) {

        const revealElements = featuredSection.querySelectorAll(
            '.featured-pre-title, .featured-card'
        );

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${index * 0.15}s`;
        });

        const featuredObserver = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                revealElements.forEach(element => {
                    element.classList.toggle('featured-visible', entry.isIntersecting);
                });

            });

        }, {
            threshold: 0.15
        });

        featuredObserver.observe(featuredSection);
    }
});