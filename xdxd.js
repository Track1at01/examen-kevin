const negro = document.getElementById("negro")
const header = document.getElementById("header")
const pes = document.getElementById("pes")
const logo = document.getElementById("logo")
negro.addEventListener("click", () => {

    header.classList.toggle("menu")
    pes.classList.toggle("pes2")
logo.classList.toggle("logo2")

})