//Submit Button
document.getElementById('submit-button').addEventListener('click', function() {
    alert("Was submitted");
});

//Clear Button
document.getElementById('clear-button').addEventListener('click', function() {
    document.getElementById('data-form').requestFullscreen();
    alert("Was cleared");
});
