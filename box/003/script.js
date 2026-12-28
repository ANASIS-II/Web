const underDigit = 6;
const start = 1793545200000;
const end = 1840806000000;

function main(){
    const now = new Date().getTime();
    document.querySelector("#ratio").textContent = Math.floor(10 ** underDigit * (end - now) / (now - start)) / 10 ** underDigit;
    requestAnimationFrame(main);
}

main();