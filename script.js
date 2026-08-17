const videos = document.querySelectorAll(".video-card video");

const modal = document.getElementById("video-modal");
const modalVideo = document.getElementById("modal-video");
const closeButton = document.getElementById("close-video");


videos.forEach(video => {

    video.addEventListener("dblclick", () => {

        modal.classList.add("active");

        modalVideo.src = video.querySelector("source").src;

        modalVideo.play();

    });

});


closeButton.addEventListener("click", () => {

    modalVideo.pause();

    modalVideo.src = "";

    modal.classList.remove("active");

});