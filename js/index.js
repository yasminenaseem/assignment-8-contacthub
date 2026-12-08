
var openBtn = document.getElementById("open");
var closeBtn = document.getElementById("close");
var cancel = document.getElementById("cancelModalBtn");
var layerForm = document.getElementById("layerForm");
console.log(openBtn , closeBtn, cancel , layerForm);

var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAdress = document.getElementById("emailAdress");
var adress = document.getElementById("adress");
var contactGroup = document.getElementById("contactGroup");
var notes = document.getElementById("notes");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");
var saveBtn = document.getElementById("saveBtn");

var totalCount = document.getElementById("totalCount");
var favContact = document.getElementById("favContact");
var emergcyContact = document.getElementById("emergcyContact");
console.log(totalCount, favContact,emergcyContact);

var contactPhoto = document.getElementById("contactPhoto");
var photo = document.getElementById("photo");

var searchInput = document.getElementById("searchInput");

var updateTittle = document.getElementById("update");

var errorName = document.getElementById("errorName");
var errorPhone = document.getElementById("errorPhone");
var errorEmail = document.getElementById("errorEmail");

var editIndex= -1;

var contactList =[];


if (localStorage.getItem("contacts")!==null)
{
    contactList=JSON.parse(localStorage.getItem("contacts"))

}

openBtn.addEventListener("click" , function()
{
    layerForm.classList.remove("d-none");
});
closeBtn.addEventListener("click" , function()
{
    layerForm.classList.add("d-none");
});
cancel.addEventListener("click" , function()
{
    layerForm.classList.add("d-none");
});


console.log(fullName,phoneNumber,emailAdress,adress,contactGroup,notes,isFavorite,isEmergency);




// displayContact();
// displayFav();
// displayEmergcy();
// updateStates();

function addContact()
{
    console.log("ijikjk.l");
    
    var contact = 
    {
        name:fullName.value,
        phone:phoneNumber.value,
        email:emailAdress.value,
        adress:adress.value,
        group:contactGroup.value,
        note:notes.value,
        fav:isFavorite.checked,
        emergency:isEmergency.checked,
        photo: photo.querySelector("img") ? photo.querySelector("img").src : ""

    }
    console.log(contact);
    contactList.push(contact)
    localStorage.setItem("contacts" , JSON.stringify(contactList));
    displayContact();
    displayFav();
    displayEmergcy();
    updateStates();
    clear();
    layerForm.classList.add("d-none")
    Swal.fire({
    title: "Added",
    icon: "success",
    draggable: true
    });
    
}


saveBtn.addEventListener("click" , function()
{   
    var namOK = validateName();
    var phoneOK = validatePhone();
    var emailOK = validateEmail();
    console.log(namOK, phoneOK, emailOK);
    
    if(namOK == false || phoneOK==false || emailOK==false)
    {
        Swal.fire({
    icon: "error",
    title: "Invalid Input",
    text: "please check the hightlighted fields before saving.!",
    });

    return
    };
    console.log("وصلنا للإضافة");


    if(editIndex==-1)
    {
        addContact();
    }

    else{
        updateContact();
    }
    
});


function displayContact()
{
     var cartona="";

    if(contactList.length==0)
    {
        cartona+=`                <div class="nocontact mt-4 d-flex align-items-center justify-content-center flex-column p-5 gap-3 ">
                    <div class="d-flex align-items-center justify-content-center book ">
                    <i class="fa-solid fa-address-book"></i>
                    </div>
                    <div class="text-center">
                        <p class="no">No contacts found</p>
                        <p class="click">Click "Add Contact" to get started</p>
                    </div>
                </div>`
    }

    else
    {
        for(var i = 0 ; i<contactList.length;i++)
        {
        cartona+=`                <div class="col-12 col-xl-6 ">
                    <div class="contact-card bg-white shadow-sm border mt-4 p-3 rounded-4">
                        <div class="d-flex align-items-center gap-3">
                            <div class=" ys text-uppercase position-relative">
                                ${contactList[i].photo != "" ? `
        <img src="${contactList[i].photo}"
        class="w-100 h-100 rounded-circle object-fit-cover">
` : `
    ${contactList[i].name.substring(0,2)}
`}
    ${contactList[i].fav == true ? `
    <div class="d-flex align-items-center justify-content-center st bg-warning">
        <i class="fa-solid fa-star"></i>
    </div>
` : ""}
    ${contactList[i].emergency == true ? `
    <div class="d-flex align-items-center justify-content-center ss bg-danger">
        <i class="fa-solid fa-heart-pulse"></i>
    </div>
` : ""}
                            </div>
                            <div>
                                <h3 class="a">${contactList[i].name}</h3>
                                <div class="d-flex gap-2 align-items-center">
                                    <div class="d-flex align-items-center justify-content-center phone text-primary"><i class="fa-solid fa-phone"></i></div>
                                    <span class="tel">${contactList[i].phone}</span>
                                </div>
                            </div>
                        </div>

                        <div class="mt-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="m d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-envelope"></i>
                            </div>
                            <span class="y">${contactList[i].email}</span>
                        </div>
                        <div class="d-flex align-items center gap-2 mt-2">
                            <div class="u d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-location-dot"></i>
                            </div>
                            <span class="y">${contactList[i].adress}</span>
                        </div>
                        </div>

                        <div class="mt-3 d-flex gap-2">
                            <span class="work">${contactList[i].group}</span>
                            ${contactList[i].emergency ? `                            <span class=" e">
                                <i class="fa-solid fa-heart-pulse"></i>
                                Emergency
                            </span>` : " "}

                        </div>

                        <div class="mt-3 border-top  d-flex align-items-center justify-content-between pt-3 ">
                            <div class="d-flex gap-1 ">
                                <a href="tel:${contactList[i].phone}" class="btn btn-sm  border-0 p"><i class="fa-solid fa-phone"></i></a>
                                <a href="mailto:${contactList[i].email}" class="btn btn-sm  border-0 c"><i class="fa-solid fa-envelope"></i></a>
                            </div>
                            <div class="d-flex gap-2">
                                <button onClick="toggleFav(${i})" class="btn btn-sm f"><i class=" ${contactList[i].fav ? 'fa-solid fa-star text-warning' : 'fa-regular fa-star text-secondary' }"></i></button>
                                <button onClick="toggleEmergency(${i})" class="btn btn-sm f l"><i class=" ${contactList[i].emergency ? 'fa-solid fa-heart-pulse text-danger' :'fa-regular fa-heart text-secondary'}"></i></button>
                                <button class="btn btn-sm f text-secondary bg-transparent hh" onClick="editContact(${i})"><i class="fa-solid fa-pen"></i></button>
                                <button class="btn btn-sm f text-secondary bg-transparent yy " onClick="deleteContact(${i})"><i class="fa-solid fa-trash"></i></button>
                            </div>

                        </div>
                    </div>
                </div>`
        }
    }
    document.getElementById("contactContainer").innerHTML=cartona;
} ;
    displayContact();

function updateStates()
{
    var total = contactList.length;
    var favo = 0;
    var emer= 0 ;

    for(var i=0 ; i<contactList.length;i++)
    {
        if(contactList[i].fav == true)
        {
            favo++;
        };

        if(contactList[i].emergency==true)
        {
            emer++;
        };
    }

    totalCount.innerHTML=total;
    favContact.innerHTML=favo;
    emergcyContact.innerHTML=emer;
};


function displayFav ()
{
    var cartona="";
    var count = 0 ;
    for(var i=0 ; i<contactList.length;i++)
    {
        if(contactList[i].fav==true)
        {
            count++;
            cartona+=`                <div class="ffav d-flex align-items-center justify-content-between p-3 py-4 ">
                        <div  class=" d-flex align-items-center gap-2 ">
                            <div class="a5 d-flex align-items-center justify-content-center">${contactList[i].name.substring(0,2)}</div>
                            <div>
                                <h4  class="abd">${contactList[i].name}</h4>
                                <p class="el">${contactList[i].phone}</p>
                            </div>

                        </div>
                        <a href="tel:${contactList[i].phone}" class="btn btn-sm  zz">
                                <i class="fa-solid fa-phone"></i>
                            </a>
                    </div>`
        }


    }


            if(count==0)
        {
            cartona+=`                     <div class=" text-center  p-4 " >
                        <p class="noo ">No favorites yet</p>
                    </div>`
        };
    document.getElementById("favoritesList").innerHTML=cartona;
}
displayFav();

function displayEmergcy()
{
    var cartona = "";
    var count = 0 ;
    for(var i =0 ; i<contactList.length;i++)
    {
        if(contactList[i].emergency==true)
        {
            count++;
            cartona+=`                    <div class="ffav d-flex align-items-center justify-content-between p-3 py-4 ">
                        <div  class=" d-flex align-items-center gap-2 ">
                            <div class="a5 d-flex align-items-center justify-content-center">${contactList[i].name.substring(0,2)}</div>
                            <div>
                                <h4  class="abd">${contactList[i].name}</h4>
                                <p class="el">${contactList[i].phone}</p>
                            </div>

                        </div>
                        <a href="tel:${contactList[i].phone}" class="btn btn-sm  zz gg">
                                <i class="fa-solid fa-phone"></i>
                            </a>
                    </div>`
        }
    }

    if(count==0)
    {
        cartona+=`                     <div class=" text-center  p-4 " >
                        <p class="noo ">No emergency contacts yet</p>
                    </div>`
    }
    document.getElementById("emergcyList").innerHTML=cartona
}

displayEmergcy();



contactPhoto.addEventListener("change" , function(){
    var image = contactPhoto.files[0];
    photo.innerHTML=`<img src="${URL.createObjectURL(image)}" class="w-100 h-100 rounded-3 object-fit-cover" >`;
});


function clear ()
{
        fullName.value="";
        phoneNumber.value="";
        emailAdress.value="";
        adress.value="";
        contactGroup.value="";
        notes.value="";
        isFavorite.checked=false;
        isEmergency.checked=false;
        // photo.innerHTML='<i class="fa-solid fa-user"></i>'
        fullName.classList.remove("is-valid", "is-invalid");
        phoneNumber.classList.remove("is-valid", "is-invalid");
        emailAdress.classList.remove("is-valid", "is-invalid");
        errorName.classList.add("d-none");
        errorPhone.classList.add("d-none");
        errorEmail.classList.add("d-none");
}


function deleteContact(index)

{   Swal.fire({
    title: "Are you sure?",
    text: "Do you want to delete this contact?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel"
    }).then(function(result){
        if(result.isConfirmed)
        {
        contactList.splice(index,1)
        localStorage.setItem("contacts" , JSON.stringify(contactList));
        displayContact();
        displayFav();
        displayEmergcy();
        updateStates();



        Swal.fire({
        title: "Deleted!",
        text: "Contact deleted successfully.",
        icon: "success"
            });
        }
    });

}

function editContact(index)
{
    editIndex=index;
    fullName.value= contactList[index].name;
    phoneNumber.value = contactList[index].phone;
    emailAdress.value = contactList[index].email;
    adress.value = contactList[index].adress;
    contactGroup.value = contactList[index].group;
    notes.value = contactList[index].note;
    isFavorite.checked=contactList[index].fav;
    isEmergency.checked=contactList[index].emergency;
    layerForm.classList.remove("d-none");
    updateTittle.innerHTML="Edit Contact";
}

function updateContact()
{
    var contact =
    {
        name: fullName.value,
        phone: phoneNumber.value,
        email: emailAdress.value,
        adress: adress.value,
        group: contactGroup.value,
        note: notes.value,
        fav: isFavorite.checked,
        emergency: isEmergency.checked
    };

    contactList.splice(editIndex, 1, contact);

    localStorage.setItem("contacts", JSON.stringify(contactList));

    displayContact();
    displayFav();
    displayEmergcy();
    updateStates();

    editIndex = -1;
    clear();

    layerForm.classList.add("d-none")
    updateTittle.innerHTML="Add New Contact";
    Swal.fire({
    title: "Updated!",
    icon: "success",
    draggable: true
});
}

function searchContact ()
{
    var term = searchInput.value.toLowerCase();
    var cartona="";
    for(var i =0 ; i<contactList.length;i++)
    {
        if(contactList[i].name.toLowerCase().includes(term)|| contactList[i].phone.includes(term)|| contactList[i].email.toLowerCase().includes(term) )
        {
                    cartona+=`                <div class="col-12 col-xl-6 ">
                    <div class="contact-card bg-white shadow-sm border mt-4 p-3 rounded-4">
                        <div class="d-flex align-items-center gap-3">
                            <div class=" ys text-uppercase position-relative">
                                ${contactList[i].photo != "" ? `
        <img src="${contactList[i].photo}"
        class="w-100 h-100 rounded-circle object-fit-cover">
` : `
    ${contactList[i].name.substring(0,2)}
`}
    ${contactList[i].fav == true ? `
    <div class="d-flex align-items-center justify-content-center st bg-warning">
        <i class="fa-solid fa-star"></i>
    </div>
` : ""}
    ${contactList[i].emergency == true ? `
    <div class="d-flex align-items-center justify-content-center ss bg-danger">
        <i class="fa-solid fa-heart-pulse"></i>
    </div>
` : ""}
                            </div>
                            <div>
                                <h3 class="a">${contactList[i].name}</h3>
                                <div class="d-flex gap-2 align-items-center">
                                    <div class="d-flex align-items-center justify-content-center phone text-primary"><i class="fa-solid fa-phone"></i></div>
                                    <span class="tel">${contactList[i].phone}</span>
                                </div>
                            </div>
                        </div>

                        <div class="mt-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="m d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-envelope"></i>
                            </div>
                            <span class="y">${contactList[i].email}</span>
                        </div>
                        <div class="d-flex align-items center gap-2 mt-2">
                            <div class="u d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-location-dot"></i>
                            </div>
                            <span class="y">${contactList[i].adress}</span>
                        </div>
                        </div>

                        <div class="mt-3 d-flex gap-2">
                            <span class="work">${contactList[i].group}</span>
                            <span class=" e">
                                <i class="fa-solid fa-heart-pulse"></i>
                                Emergency
                            </span>

                        </div>

                        <div class="mt-3 border-top  d-flex align-items-center justify-content-between pt-3 ">
                            <div class="d-flex gap-1 ">
                                <a href="tel:${contactList[i].phone}" class="btn btn-sm  border-0 p"><i class="fa-solid fa-phone"></i></a>
                                <a href="mailto:${contactList[i].email}" class="btn btn-sm  border-0 c"><i class="fa-solid fa-envelope"></i></a>
                            </div>
                            <div class="d-flex gap-2">
                                <button onClick="toggleFav(${i})" class="btn btn-sm f"><i class=" ${contactList[i].fav ? 'fa-solid fa-star text-warning' : 'fa-regular fa-star text-secondary' }"></i></button>
                                <button onClick="toggleEmergency(${i})" class="btn btn-sm f"><i class="${contactList[i].emergency ? 'fa-solid fa-heart-pulse text-danger' :'fa-regular fa-heart text-secondary'}"></i></button>
                                <button class="btn btn-sm f text-secondary bg-transparent hh" onClick="editContact(${i})"><i class="fa-solid fa-pen"></i></button>
                                <button class="btn btn-sm f text-secondary bg-transparent yy " onClick="deleteContact(${i})"><i class="fa-solid fa-trash"></i></button>
                            </div>

                        </div>
                    </div>
                </div>`
        }
    }

    if (term=="")
    {
        displayContact();
        return
    }
    document.getElementById("contactContainer").innerHTML=cartona;

}

searchInput.addEventListener("input" ,function(){
    searchContact();
})


function toggleFav(index)
{
    contactList[index].fav =! contactList[index].fav;
    localStorage.setItem("contacts" , JSON.stringify(contactList));
        if(searchInput.value == "")
    {
        displayContact();
    }
    else
    {
        searchContact();
    }

    displayFav();
    displayEmergcy();
    updateStates();

}
function toggleEmergency(index)
{
    contactList[index].emergency =! contactList[index].emergency;
    localStorage.setItem("contacts" , JSON.stringify(contactList));
    

        if(searchInput.value == "")
    {
        displayContact();
    }
    else
    {
        searchContact();
    }

    displayFav();
    displayEmergcy();
    updateStates();

}



var nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/;
var phoneRegex = /^01[0125][0-9]{8}$/;
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName ()
{
    if(nameRegex.test(fullName.value.trim()))
    {
        fullName.classList.add("is-valid");
        fullName.classList.remove("is-invalid");
        errorName.classList.add("d-none");
        return true
    }
    else
    {
        fullName.classList.add("is-invalid");
        fullName.classList.remove("is-valid");
        errorName.classList.remove("d-none");
        return false
    }
}

fullName.addEventListener("input" , function()
{
    validateName();
});



function validatePhone ()
{
    if(phoneRegex.test(phoneNumber.value.trim()))
    {
        phoneNumber.classList.add("is-valid");
        phoneNumber.classList.remove("is-invalid");
        errorPhone.classList.add("d-none");
        return true
    }
    else
    {
        phoneNumber.classList.add("is-invalid");
        phoneNumber.classList.remove("is-valid");
        errorPhone.classList.remove("d-none");
        return false
    }
}

phoneNumber.addEventListener("input" , function()
{
    validatePhone();
});


function validateEmail ()
{
    if(emailAdress.value.trim()=="")
    {
        emailAdress.classList.remove("is-valid" , "is-invalid");
        errorEmail.classList.add("d-none");
        return true
    }

    if(emailRegex.test(emailAdress.value.trim()))
    {
        emailAdress.classList.add("is-valid");
        emailAdress.classList.remove("is-invalid");
        errorEmail.classList.add("d-none");
        return true
    }
    else 
    {
        emailAdress.classList.remove("is-valid");
        emailAdress.classList.add("is-invalid");
        errorEmail.classList.remove("d-none");
        return false
    }

};

emailAdress.addEventListener("input" , function()
{
    validateEmail();
});