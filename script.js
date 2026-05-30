const editor = document.getElementById("editor");

editor.addEventListener("input", () => {
    localStorage.setItem("document", editor.value);
});

window.onload = () => {
    editor.value = localStorage.getItem("document") || "";
};