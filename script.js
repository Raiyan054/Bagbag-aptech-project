<<<<<<< HEAD
 
 
 
 
 
 // Toggle Mobile Menu
 document.addEventListener("DOMContentLoaded", function () {
    console.log("JS Loaded!"); // Console me check karne ke liye
  
    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");
  
    if (!menuToggle || !mobileMenu) {
        console.error("menuToggle or mobileMenu not found!");
        return;
    }
  
    menuToggle.addEventListener("click", function () {
        console.log("Menu Button Clicked!"); // Check karne ke liye
        mobileMenu.classList.toggle("active");
    });
  
    // Mobile Categories Dropdown
    const mobileCategoriesBtn = document.getElementById("mobile-categories-btn");
    const mobileCategories = document.getElementById("mobile-categories");
  
    if (mobileCategoriesBtn && mobileCategories) {
        mobileCategoriesBtn.addEventListener("click", function (e) {
            e.preventDefault();
            mobileCategories.classList.toggle("active");
        });
    }
  });
  
  
  document.addEventListener("DOMContentLoaded", function () {
      const buyButtons = document.querySelectorAll(".btn a:first-child");
    
      buyButtons.forEach(button => {
        button.addEventListener("click", function (e) {
          e.preventDefault(); // Prevent default link behavior
    
          const card = this.closest(".card");
          const productName = card.querySelector(".product-name").innerText;
          const productDescription = card.querySelector(".product-description").innerText;
          const productPrice = card.querySelector(".price ins").innerText;
          const productImage = card.querySelector("img").src;
          const originalPrice = card.querySelector(".price del").innerText;
    
          // Store data in localStorage
          localStorage.setItem("productName", productName);
          localStorage.setItem("productDescription", productDescription);
          localStorage.setItem("productPrice", productPrice);
          localStorage.setItem("productImage", productImage);
          localStorage.setItem("originalPrice", originalPrice);
    
          // Redirect to product page
          window.location.href = "product.html";
        });
      });
    });
    document.addEventListener("DOMContentLoaded", function () {
      const productName = localStorage.getItem("productName");
      const productDescription = localStorage.getItem("productDescription");
      const productPrice = localStorage.getItem("productPrice");
      const productImage = localStorage.getItem("productImage");
      const originalPrice = localStorage.getItem("originalPrice");
  
      if (productName) {
          document.querySelector(".product-details h3").innerText = productName;
          document.querySelector(".description").innerText = productDescription;
          document.querySelector(".price").innerHTML = `Rs <del>${originalPrice}</del> <ins>${productPrice}</ins>`;
          document.querySelector(".product-image img").src = productImage;
      } else {
          console.error("Product details not found in localStorage!");
      }
  });
  document.addEventListener("DOMContentLoaded", function () {
      const form = document.querySelector("form");
    
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
    
          const name = document.getElementById("name").value;
          const phone = document.getElementById("phone").value;
          const age = document.getElementById("age").value;
          const email = document.getElementById("email").value;
          const satisfaction = document.getElementById("satisfaction").value;
          const expectations = document.getElementById("expectations").value;
          const recommendation = document.getElementById("recommendation").value;
    
          const newEntry = {
            name,
            phone,
            age,
            email,
            satisfaction,
            expectations,
            recommendation,
            submittedAt: new Date().toLocaleString()
          };
    
          let entries = JSON.parse(localStorage.getItem("contactFormEntries")) || [];
          entries.push(newEntry);
          localStorage.setItem("contactFormEntries", JSON.stringify(entries));
    
          alert("Feedback submitted! Thank you.");
          console.log("New Entry Submitted:", newEntry);
          console.log("Updated Entries:", entries);
    
          this.reset();
        });
      }
    });
  
    document.addEventListener("DOMContentLoaded", function () {
      const form = document.querySelector("form");
  
      // Display all saved entries in the console
      const entries = JSON.parse(localStorage.getItem("contactFormEntries")) || [];
      console.log("All Form Entries:", entries);
  
      form.addEventListener("submit", function (e) {
        e.preventDefault();
  
        // Get values from input fields
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;
  
        // Create a new entry
        const newEntry = {
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toLocaleString()
        };
  
        // Save to localStorage
        let entries = JSON.parse(localStorage.getItem("contactFormEntries")) || [];
        entries.push(newEntry);
        localStorage.setItem("contactFormEntries", JSON.stringify(entries));
  
        // Confirmation alert
        alert(
          `Form Submitted!\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`
        );
  
        // Console log
        console.log("New Entry Submitted:", newEntry);
        console.log("Updated Entries:", entries);
  
        // Reset the form
        this.reset();
      });
    });
  
  
  
=======
 
 
 
 
 
 // Toggle Mobile Menu
 document.addEventListener("DOMContentLoaded", function () {
    console.log("JS Loaded!"); // Console me check karne ke liye
  
    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");
  
    if (!menuToggle || !mobileMenu) {
        console.error("menuToggle or mobileMenu not found!");
        return;
    }
  
    menuToggle.addEventListener("click", function () {
        console.log("Menu Button Clicked!"); // Check karne ke liye
        mobileMenu.classList.toggle("active");
    });
  
    // Mobile Categories Dropdown
    const mobileCategoriesBtn = document.getElementById("mobile-categories-btn");
    const mobileCategories = document.getElementById("mobile-categories");
  
    if (mobileCategoriesBtn && mobileCategories) {
        mobileCategoriesBtn.addEventListener("click", function (e) {
            e.preventDefault();
            mobileCategories.classList.toggle("active");
        });
    }
  });
  
  
  document.addEventListener("DOMContentLoaded", function () {
      const buyButtons = document.querySelectorAll(".btn a:first-child");
    
      buyButtons.forEach(button => {
        button.addEventListener("click", function (e) {
          e.preventDefault(); // Prevent default link behavior
    
          const card = this.closest(".card");
          const productName = card.querySelector(".product-name").innerText;
          const productDescription = card.querySelector(".product-description").innerText;
          const productPrice = card.querySelector(".price ins").innerText;
          const productImage = card.querySelector("img").src;
          const originalPrice = card.querySelector(".price del").innerText;
    
          // Store data in localStorage
          localStorage.setItem("productName", productName);
          localStorage.setItem("productDescription", productDescription);
          localStorage.setItem("productPrice", productPrice);
          localStorage.setItem("productImage", productImage);
          localStorage.setItem("originalPrice", originalPrice);
    
          // Redirect to product page
          window.location.href = "product.html";
        });
      });
    });
    document.addEventListener("DOMContentLoaded", function () {
      const productName = localStorage.getItem("productName");
      const productDescription = localStorage.getItem("productDescription");
      const productPrice = localStorage.getItem("productPrice");
      const productImage = localStorage.getItem("productImage");
      const originalPrice = localStorage.getItem("originalPrice");
  
      if (productName) {
          document.querySelector(".product-details h3").innerText = productName;
          document.querySelector(".description").innerText = productDescription;
          document.querySelector(".price").innerHTML = `Rs <del>${originalPrice}</del> <ins>${productPrice}</ins>`;
          document.querySelector(".product-image img").src = productImage;
      } else {
          console.error("Product details not found in localStorage!");
      }
  });
  document.addEventListener("DOMContentLoaded", function () {
      const form = document.querySelector("form");
    
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
    
          const name = document.getElementById("name").value;
          const phone = document.getElementById("phone").value;
          const age = document.getElementById("age").value;
          const email = document.getElementById("email").value;
          const satisfaction = document.getElementById("satisfaction").value;
          const expectations = document.getElementById("expectations").value;
          const recommendation = document.getElementById("recommendation").value;
    
          const newEntry = {
            name,
            phone,
            age,
            email,
            satisfaction,
            expectations,
            recommendation,
            submittedAt: new Date().toLocaleString()
          };
    
          let entries = JSON.parse(localStorage.getItem("contactFormEntries")) || [];
          entries.push(newEntry);
          localStorage.setItem("contactFormEntries", JSON.stringify(entries));
    
          alert("Feedback submitted! Thank you.");
          console.log("New Entry Submitted:", newEntry);
          console.log("Updated Entries:", entries);
    
          this.reset();
        });
      }
    });
  
    document.addEventListener("DOMContentLoaded", function () {
      const form = document.querySelector("form");
  
      // Display all saved entries in the console
      const entries = JSON.parse(localStorage.getItem("contactFormEntries")) || [];
      console.log("All Form Entries:", entries);
  
      form.addEventListener("submit", function (e) {
        e.preventDefault();
  
        // Get values from input fields
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;
  
        // Create a new entry
        const newEntry = {
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toLocaleString()
        };
  
        // Save to localStorage
        let entries = JSON.parse(localStorage.getItem("contactFormEntries")) || [];
        entries.push(newEntry);
        localStorage.setItem("contactFormEntries", JSON.stringify(entries));
  
        // Confirmation alert
        alert(
          `Form Submitted!\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`
        );
  
        // Console log
        console.log("New Entry Submitted:", newEntry);
        console.log("Updated Entries:", entries);
  
        // Reset the form
        this.reset();
      });
    });
  
  
  
>>>>>>> 0c626d6e8548abec118db83fa684ac58e99eca80
  