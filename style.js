const main = document.querySelector(".tourch");


main.addEventListener('mousemove',function(det){
    document.body.style.setProperty("--x", det.x + 'px');
    document.body.style.setProperty("--y", det.y + 'px');
    console.log(det.x);
    
    
})
