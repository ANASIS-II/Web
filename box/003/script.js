const start = 1793545200000;
const end = 1840806000000;

function main(){
    const now = new Date().getTime();
    document.querySelector("#ratio").textContent = (now - start) / (end - now);
    requestAnimationFrame(main);
}

main();