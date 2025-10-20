function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}vw)`; // px 대신 vw 사용
    countDisplay.textContent = `${currentIndex + 1} / ${total}`;
}
