const menuToggle = document.getElementById("menuToggle");
        const menuBg = document.getElementById("menuBg");
        const navMenu = document.getElementById("navMenu");
        const navbar = document.getElementById("navbar");

        // Open / Close Menu
        menuToggle.addEventListener("click", () => {
            const isActive = menuToggle.classList.toggle("active");
            menuBg.classList.toggle("active", isActive);
            navMenu.classList.toggle("show", isActive);
            document.body.classList.toggle("no-scroll", isActive);
            document.body.classList.toggle("menu-open", isActive);
        });

        // Close menu when a link is clicked
        document.querySelectorAll(".nav-left ul li a").forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("active");
                menuBg.classList.remove("active");
                navMenu.classList.remove("show");
                document.body.classList.remove("no-scroll", "menu-open");
            });
        });

        // Navbar scroll effect
        window.addEventListener("scroll", () => {
            const scrolled = window.scrollY > 50;
            navbar.classList.toggle("scrolled", scrolled);
        });
// CURSOR
 const dot = document.querySelector(".cursor-dot");
  const outline = document.querySelector(".cursor-outline");

  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Move the small dot instantly
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  function animate() {
    // Smooth trailing for the circle
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    outline.style.left = outlineX + "px";
    outline.style.top = outlineY + "px";

    requestAnimationFrame(animate);
  }
  animate();

  // Hover grow effect
  document.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      dot.classList.add("active");
      outline.classList.add("active");
    });
    el.addEventListener("mouseleave", () => {
      dot.classList.remove("active");
      outline.classList.remove("active");
    });
  });