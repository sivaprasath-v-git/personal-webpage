// SCROLL ANIMATION

const observer = new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      entry.target.classList.add('show');

    }

  });

});

document
.querySelectorAll('.hidden')
.forEach((el)=>observer.observe(el));


// TYPING EFFECT

const text = [

  "Java Backend Developer",

  "IoT Developer",

  "Machine Learning Enthusiast",

  "Software Engineer"

];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

  if(count === text.length){

    count = 0;

  }

  currentText = text[count];

  letter = currentText.slice(0, ++index);

  document.querySelector(".typing-text")
  .textContent = letter;

  if(letter.length === currentText.length){

    count++;

    index = 0;

    setTimeout(type,1000);

  }

  else{

    setTimeout(type,100);

  }

})();


// EMAILJS

emailjs.init("UhvHOpCWxV5X566TS");

document
.getElementById("contact-form")
.addEventListener("submit", function(event){

  event.preventDefault();

  emailjs.send(
    "service_4ntgw57",
    "template_33rzl2b",
    {
      user_name:this.user_name.value,
      user_email:this.user_email.value,
      subject:this.subject.value,
      message:this.message.value
    }
  )

  .then(function(){

    alert("Message Sent Successfully!");

    document
    .getElementById("contact-form")
    .reset();

  })

  .catch(function(error){

    alert("Failed To Send Message");

    console.log(error);

  });

});