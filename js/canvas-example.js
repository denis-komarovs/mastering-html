const canvas = document.querySelector("#landscape-canvas");

if (canvas) {
    const context = canvas.getContext("2d");

    if (context) {
        const { width, height } = canvas;

        context.fillStyle = "#e8f3ff";
        context.fillRect(0, 0, width, height);

        context.fillStyle = "#f4b942";
        context.beginPath();
        context.arc(width - 75, 60, 30, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = "#6fae72";
        context.fillRect(0, height - 55, width, 55);

        context.fillStyle = "#123a63";
        context.beginPath();
        context.moveTo(90, height - 55);
        context.lineTo(255, 45);
        context.lineTo(420, height - 55);
        context.closePath();
        context.fill();
    }
}