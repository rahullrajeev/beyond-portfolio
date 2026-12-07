// Enable JavaScript-specific styles

document.body.classList.add("js");


// Mobile Navigation

const menu = document.querySelector(".menu");

const nav = document.querySelector("#nav");


// Close Mobile Menu

function closeMenu() {

    nav.classList.remove("open");

    menu.setAttribute("aria-expanded", "false");

    menu.textContent = "Menu +";

}


// Toggle Mobile Menu

menu.addEventListener("click", () => {

    const open = nav.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(open));

    menu.textContent = open ? "Close −" : "Menu +";

});


// Close Menu When a Navigation Link Is Clicked

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


// Close Menu Using Escape Key

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        nav.classList.contains("open")
    ) {

        closeMenu();

        menu.focus();

    }

});


// Scroll Reveal Animation

if (
    "IntersectionObserver" in window &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove("pending");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );

    document.querySelectorAll(".reveal").forEach(element => {

        element.classList.add("pending");

        observer.observe(element);

    });

}


// Scroll Progress Indicator

const progress = document.querySelector(".progress");

function updateProgress() {

    const max =
        document.documentElement.scrollHeight - innerHeight;

    const scrollProgress = max > 0
        ? Math.min(1, Math.max(0, scrollY / max))
        : 0;

    progress.style.transform =
        "scaleX(" + scrollProgress + ")";

}


// Optimise Scroll Events

let frame = 0;

addEventListener(

    "scroll",

    () => {

        if (!frame) {

            frame = requestAnimationFrame(() => {

                frame = 0;

                updateProgress();

            });

        }

    },

    {
        passive: true
    }

);


// Update Progress When Screen Size Changes

addEventListener("resize", updateProgress);

updateProgress();


// Live Indian Standard Time

const clock = document.querySelector("#clock");

function updateClock() {

    const currentTime = new Intl.DateTimeFormat(

        "en-IN",

        {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }

    ).format(new Date());

    clock.textContent = currentTime + " IST";

}


// Initialise Clock

updateClock();


// Update Clock Every 15 Seconds

setInterval(updateClock, 15000);


// Copy Email Functionality

const copyButton = document.querySelector("#copy");

copyButton.addEventListener("click", async () => {

    const status = document.querySelector("#status");

    try {

        await navigator.clipboard.writeText(
            "r4hullrajeev@gmail.com"
        );

        status.textContent = "Email copied.";

    }

    catch {

        // Fallback for browsers without Clipboard API access

        const range = document.createRange();

        const emailLink = document.querySelector(
            '.email a[href^="mailto:"]'
        );

        range.selectNodeContents(emailLink);

        const selection = getSelection();

        selection.removeAllRanges();

        selection.addRange(range);

        status.textContent =
            "Email selected. Press Ctrl+C or Command+C to copy.";

    }

});