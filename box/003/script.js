const underDigit = 6;
const start = 1793545200000;
const end = 1840806000000;

function main(){
    const now = new Date().getTime();
    const ratio = (end - now) / (now - start);
    document.querySelector("#ratio").textContent = Math.floor(ratio * 10 ** underDigit) / 10 ** underDigit;
    document.querySelector("#hyper").textContent = ratio;
    requestAnimationFrame(main);
}

main();