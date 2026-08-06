// ==========================================
// NASEEM ABBAS AND SONS
// script.js
// ==========================================

// EmailJS Initialize
emailjs.init({
    publicKey: "zqqJazUp76PEMf8oK",
});

// Form
const form = document.getElementById("quotationForm");

const loading = document.getElementById("loadingMessage");
const success = document.getElementById("successMessage");
const error = document.getElementById("errorMessage");

// ================================
// Enable / Disable Offer Box
// ================================

document.querySelectorAll("tbody tr").forEach((row)=>{

    const radios = row.querySelectorAll("input[type='radio']");
    const offer = row.querySelector(".offer-box");

    if(!offer) return;

    offer.disabled = true;

    radios.forEach(radio=>{

        radio.addEventListener("change",()=>{

            if(radio.value==="Not Accepted"){

                offer.disabled=false;
                offer.focus();

            }else{

                offer.disabled=true;
                offer.value="";

            }

        });

    });

});

// ====================================
// Submit Form
// ====================================

form.addEventListener("submit",function(e){

e.preventDefault();

loading.style.display="block";
success.style.display="none";
error.style.display="none";

// -------------------------------
// Prices
// -------------------------------

let message="";

document.querySelectorAll("tbody tr").forEach((row)=>{

const caliber=row.cells[0].innerText;
const quality=row.cells[1].innerText;
const price=row.cells[2].innerText;

const status=row.querySelector("input[type='radio']:checked");

const offer=row.querySelector(".offer-box");

message+=
`${caliber} ${quality}

Price : €${price}

Status : ${status ? status.value : "No Selection"}

Offer : ${offer.value}

-----------------------

`;

});

// -------------------------------
// Payment Terms
// -------------------------------

const payment1=document.querySelector("input[name='payment1']:checked");
const payment2=document.querySelector("input[name='payment2']:checked");

let paymentTerms="";

paymentTerms+=
`25% Against Bill of Lading :

${payment1 ? payment1.value : "No Selection"}

`;

paymentTerms+=
`
75% CAD :

${payment2 ? payment2.value : "No Selection"}

`;

// -------------------------------
// Preferred Terms
// -------------------------------

const preferred=document.querySelector("textarea[name='preferred_payment']").value;

const comments=document.querySelector("textarea[name='comments']").value;

// -------------------------------
// EmailJS
// -------------------------------

emailjs.send(

"service_dk5mhyd",

"template_wpozlkw",

{

buyer_name:
document.querySelector("input[name='buyer_name']").value,

company_name:
document.querySelector("input[name='company_name']").value,

message:message,

payment_terms:
paymentTerms +

"\nPreferred Terms :\n" +

preferred,

buyer_offer:
"Please see message section above.",

comments:comments

}

)

.then(function(){

loading.style.display="none";

success.style.display="block";

form.reset();

window.scrollTo({

top:0,

behavior:"smooth"

});

})

.catch(function(err){

console.log(err);

loading.style.display="none";

error.style.display="block";

});

});