/* ========================================
   PROFILE IMAGE FALLBACK
======================================== */
document.querySelectorAll(".profile-photo img")
    .forEach(function (image) {
        function hideMissingImage() {
            image.hidden = true;
        }
        image.addEventListener("error", hideMissingImage);
        if (image.complete && image.naturalWidth === 0) {
            hideMissingImage();
        }
    });

