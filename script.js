// OPEN INVITATION

const openInvite = document.getElementById("openInvite");

const openingScreen = document.querySelector(".opening-screen");

const invitation = document.querySelector(".invitation");


openInvite.onclick = function(){

    openingScreen.style.display = "none";

    invitation.classList.remove("hidden");

};






// RSVP POPUP

const openRSVP = document.getElementById("openRSVP");

const rsvpModal = document.getElementById("rsvpModal");

const closeRSVP = document.getElementById("closeRSVP");


if(openRSVP){

openRSVP.addEventListener("click", function(){

    rsvpModal.style.display="flex";

});

}



if(closeRSVP){

closeRSVP.addEventListener("click", function(){

    rsvpModal.style.display="none";

});

}




// COUNTDOWN

const partyDate = new Date(
"November 14, 2026 18:00:00"
).getTime();



function countdown(){


const now = new Date().getTime();


const distance = partyDate - now;


if(distance < 0) return;



document.getElementById("days").innerHTML =
Math.floor(distance / (1000*60*60*24));


document.getElementById("hours").innerHTML =
Math.floor((distance / (1000*60*60)) % 24);


document.getElementById("minutes").innerHTML =
Math.floor((distance / (1000*60)) % 60);


document.getElementById("seconds").innerHTML =
Math.floor((distance / 1000) % 60);


}


setInterval(countdown,1000);

countdown();





// GOLD PARTICLES


const particles =
document.getElementById("particles");


function createParticle(){


if(!particles) return;


let p=document.createElement("span");


p.style.position="absolute";

p.style.width="5px";

p.style.height="5px";

p.style.background="#d4af37";

p.style.borderRadius="50%";

p.style.left=Math.random()*100+"%";

p.style.top="100%";

p.style.boxShadow="0 0 10px #d4af37";


particles.appendChild(p);



p.animate(

[

{
transform:"translateY(0)",
opacity:1
},

{
transform:"translateY(-100vh)",
opacity:0
}

],

{

duration:5000

}

);



setTimeout(()=>{

p.remove();

},5000);


}


setInterval(createParticle,300);






// WHATSAPP RSVP


const rsvpForm =
document.getElementById("rsvpForm");



if(rsvpForm){


rsvpForm.addEventListener("submit", function(e){


e.preventDefault();



const name =
document.getElementById("name").value;


const attendance =
document.getElementById("attendance").value;


const adults =
document.getElementById("adults").value;


const children =
document.getElementById("children").value;



const phone =
"27844424422";



const text =

`Hello, I would like to RSVP for Bruce's 60th Birthday Celebration.

Name:
${name}

Attendance:
${attendance}

Adults:
${adults}

Children:
${children}

Thank you.`;



const link =
"https://wa.me/"
+
phone
+
"?text="
+
encodeURIComponent(text);



window.open(link,"_blank");



});


}