
// =================================
// TRAVELOKA - MAIN JAVASCRIPT
// =================================

const sections = [
  ["header", "components/member1/header.html"],
  ["hero", "components/member1/hero.html"],
  ["booking", "components/member1/booking.html"],

  ["promotions", "components/member2/promotions.html"],
  ["destinations", "components/member2/destinations.html"],
  ["why-travel", "components/member2/why-travel.html"],
  ["footer", "components/member2/footer.html"]
];

// LOAD HTML COMPONENTS

async function loadSections() {

  try {

    await Promise.all(
      sections.map(async ([id, path]) => {

        const response = await fetch(path);

        if (!response.ok) {
          throw new Error(`Không tải được ${path}`);
        }

        document.getElementById(id).innerHTML =
          await response.text();

      })
    );

    setupInteractions();

  } catch (error) {

    console.error(error);

    document.body.insertAdjacentHTML(
      "afterbegin",
      '<p style="padding:16px;color:red">Không tải được giao diện. Hãy chạy bằng Live Server!</p>'
    );

  }

}

// INTERACTIONS

function setupInteractions() {

  // MOBILE MENU

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (menuButton && nav) {

    menuButton.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });

    });

  }

  // BOOKING FORM

  const form = document.querySelector("#trip-form");

  if (form) {

    form.addEventListener("submit", event => {

      event.preventDefault();

      const destination =
        document.querySelector("#destination").value.trim();

      const date =
        document.querySelector("#departure").value;

      const guests =
        document.querySelector("#guests").value;

      if (!destination) {

        alert("Bạn hãy nhập điểm đến trước nhé!");

        return;

      }

      alert(
        `Bạn đang tìm chuyến đi đến ${destination}\n` +
        `Ngày khởi hành: ${date || "Chưa chọn"}\n` +
        `Số khách: ${guests}`
      );

    });

  }

}

// START WEBSITE

loadSections();
