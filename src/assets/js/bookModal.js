document.addEventListener("DOMContentLoaded", function () {
    const openBtn = document.querySelectorAll(".button.style3");
    const modal = document.getElementById("bookingModal");
    const closeBtn = document.querySelector(".close-modal");
    const body = document.body;
    const eventTypeSelect = document.getElementById("event-type");
    const otherInput = document.getElementById("other-function-type");
    const dropdown = document.getElementById("comment-dropdown");
    const textarea = document.getElementById("additional-comments");

    openBtn.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            modal.style.display = "block";
            body.classList.add("blurred");
        });
    });

    closeBtn.addEventListener("click", function () {
        modal.style.display = "none";
        body.classList.remove("blurred");
    });

    window.addEventListener("click", function (e) {
        if (e.target === modal) {
            modal.style.display = "none";
            body.classList.remove("blurred");
        }
    });

    eventTypeSelect.addEventListener("change", function () {
        otherInput.style.display = eventTypeSelect.value === "other" ? "block" : "none";
    });

    dropdown.addEventListener("click", function () {
        const isVisible = textarea.style.display === "block";
        textarea.style.display = isVisible ? "none" : "block";
        dropdown.textContent = isVisible ? "+ Add Additional Comments" : "- Hide Additional Comments";
    });

});
