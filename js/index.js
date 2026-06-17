var personNameInput = document.getElementById("personName");
var phonePhoneInput = document.getElementById("personPhone");
var personEmailInput = document.getElementById("personEmail");
var personAddressInput = document.getElementById("personAddress");
var personGroupInput = document.getElementById("personGroup");
var personNotInput = document.getElementById("personNot");
var personIMageInput = document.getElementById("personImage");
var SearchByName = document.getElementById("searchBar");
var favoriteCheck = document.getElementById("fav");
var imregeCheck = document.getElementById("imerg");

var personList = [];
if (localStorage.getItem("person") != null) {
  personList = JSON.parse(localStorage.getItem("person"));
  displayPerson(personList);
  displayFavorites();
  displayEmergency();
}
function main(e) {
  e.preventDefault();
  var isValid = validateData();
  if (isValid == true) {
    if (personIndexToUpdate == -1) {
      saveContact();
    } else {
      update();
    }
    clearForm();
    displayPerson(personList);
    displayFavorites();
    displayEmergency();
    closeForm();
  }
}
function validateData() {
  var namePattern = /^[A-Z][a-z]{2,19}$/;
  var phonePattern = /^01[0125][0-9]{8}$/;
  var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  var addressPattern = /^[a-zA-Z0-9\s,.-]{3,50}$/;
  var notesPattern = /^.{10,100}$/;

  var name = personNameInput.value.trim();
  var phone = phonePhoneInput.value.trim();
  var email = personEmailInput.value.trim();
  var address = personAddressInput.value.trim();
  var group = personGroupInput.value;
  var notes = personNotInput.value.trim();

  personNameInput.classList.remove("is-invalid");
  phonePhoneInput.classList.remove("is-invalid");
  personEmailInput.classList.remove("is-invalid");
  personNotInput.classList.remove("is-invalid");

  if (document.getElementById("namePatternError"))
    document.getElementById("namePatternError").style.display = "none";

  if (document.getElementById("phonePatternError"))
    document.getElementById("phonePatternError").style.display = "none";

  if (document.getElementById("emailPatternError"))
    document.getElementById("emailPatternError").style.display = "none";

  if (name === "") {
    personNameInput.classList.add("is-invalid");

    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  if (!namePattern.test(name)) {
    personNameInput.classList.add("is-invalid");

    if (document.getElementById("namePatternError"))
      document.getElementById("namePatternError").style.display = "block";

    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name must start with a capital letter and be 3-20 characters long.",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  if (phone === "") {
    phonePhoneInput.classList.add("is-invalid");

    Swal.fire({
      icon: "error",
      title: "Missing Phone Number",
      text: "Please enter a phone number!",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  if (!phonePattern.test(phone)) {
    phonePhoneInput.classList.add("is-invalid");

    if (document.getElementById("phonePatternError"))
      document.getElementById("phonePatternError").style.display = "block";

    Swal.fire({
      icon: "error",
      title: "Invalid Phone Number",
      text: "Please enter a valid Egyptian phone number.",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  if (email !== "" && !emailPattern.test(email)) {
    personEmailInput.classList.add("is-invalid");

    if (document.getElementById("emailPatternError"))
      document.getElementById("emailPatternError").style.display = "block";

    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address.",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  if (address === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Address",
      text: "Please enter an address!",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  if (!addressPattern.test(address)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Address",
      text: "Address must be between 3 and 50 characters.",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  if (group === "" || group === "select" || group === "Select a group") {
    Swal.fire({
      icon: "error",
      title: "Missing Group",
      text: "Please select a group!",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  if (notes === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Notes",
      text: "Please enter notes!",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  if (!notesPattern.test(notes)) {
    personNotInput.classList.add("is-invalid");

    Swal.fire({
      icon: "error",
      title: "Invalid Notes",
      text: "Notes must be between 10 and 100 characters.",
      confirmButtonColor: "#7047ee",
    });
    return false;
  }

  return true;
}
function saveContact() {
  // creat person
  var person = {
    name: personNameInput.value,
    phone: phonePhoneInput.value,
    email: personEmailInput.value,
    address: personAddressInput.value,
    group: personGroupInput.options[personGroupInput.selectedIndex].text,
    notes: personNotInput.value,
    image: personIMageInput.value,
    isFavorite: favoriteCheck.checked,
    isImerg: imregeCheck.checked,
    img: "./images/" + personIMageInput.files[0].name,
  };
  // add person
  personList.push(person);

  // save local storage
  localStorage.setItem("person", JSON.stringify(personList));
  Swal.fire({
    title: "saved",
    text: "Contact details have been saved.",
    icon: "success",
    timer: 1500,
    showConfirmButton: false,
  });
}
function displayPerson(personList) {
  // علشان اخفى الديف بتاعت ال noContact
  var noContactDiv = document.getElementById("noContact");
  var cartona = "";
  if (personList.length == 0) {
    noContactDiv.style.setProperty("display", "flex", "important");
    document.getElementById("row").innerHTML = "";
    return;
  }
  noContactDiv.style.setProperty("display", "none", "important");
  for (var i = 0; i < personList.length; i += 1) {
    var currentObject = personList[i];
    var div = displaySinglePerson(currentObject, i);
    cartona += div;
  }
  document.getElementById("row").innerHTML = cartona;
}
function displaySinglePerson(person, i) {
  return `
    <div class="col-12 col-md-6">
      
      <div class="person-card bg-white rounded-3 p-3 h-100">
        
        <div class="top-card d-flex gap-3 align-items-center mb-3">
          <div class="wrap position-relative"><div class="liter d-flex align-items-center justify-content-center">
      ${person.name.charAt(0).toUpperCase()}
      ${person.isFavorite ? `<div class="badg badgStar position-absolute d-flex align-items-center justify-content-center"><i class="fa-solid fa-star"></i></div>` : ""}
      ${person.isImerg ? `<div class="badg badgheart position-absolute d-flex align-items-center justify-content-center"><i class="fa-solid fa-heart-pulse"></i></div>` : ""}
    </div></div>
          <div class="text d-flex flex-column gap-2">
            <h2 class="mb-0">${person.name}</h2>
            <div class="phone d-flex align-items-center gap-1">
              <i class="fa-solid fa-phone"></i>
              <p class="mb-0">${person.phone}</p>
            </div>
          </div>
        </div>

        <div class="main">
          <div class="em-loc d-flex flex-column gap-2 mb-2">
            <div class="email d-flex align-items-center gap-2">
              <i class="fa-solid fa-envelope"></i>
              <p class="mb-0">${person.email || "No Email"}</p>
            </div>
            <div class="location d-flex align-items-center gap-2">
              <i class="fa-solid fa-location-dot"></i>
              <p class="mb-0">${person.address || "No Address"}</p>
            </div>
          </div>
          <div class="group">${person.group}</div>
        </div>

        <div class="footer d-flex justify-content-between">
          <div class="right d-flex gap-2">
            <a href="tel:${person.phone}" class="action-btn-link">
      <i class="fa-solid fa-phone"></i>
    </a>
            <a href="${person.email ? `mailto:${person.email}` : "#"}" class="action-btn-link">
      <i class="fa-solid fa-envelope"></i>
    </a>
          </div>
          <div class="lefft d-flex gap-1">

            <i onclick="favorite(${i})" class="${person.isFavorite ? "fa-solid" : "fa-regular"} fa-star"></i>
       <i onclick="emergency(${i})" class="${person.isImerg ? "fa-solid text-danger" : "fa-regular"} fa-heart"></i>
            <i class="fa-solid fa-pen" onclick="estUpPersonToUpdate(${i})"></i>
            <i class="fa-solid fa-trash" onclick="prepareDelete(${i})"></i>
          </div>
        </div>

      </div>
    </div>`;
}
// بشوف لو عنصر فيفورت هستخدم النجمه الكامله ولو مش فيفورت النجمه التانيه عن طريق ال ternary operator
function clearForm() {
  personNameInput.value = "";
  phonePhoneInput.value = "";
  personEmailInput.value = "";
  personAddressInput.value = "";
  personGroupInput.value = "";
  personNotInput.value = "";
  personIMageInput.value = "";
  favoriteCheck.checked = false;
  imregeCheck.checked = false;
}

function prepareDelete(index) {
  // هجيب اسم الشخص علشان يظهر فى الرساله
  var targetName = personList[index].name;
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${targetName}? This action cannot be undone.!`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "rgb(96, 103, 115)",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.isConfirmed) {
      // بحذف اول كارت فى الليست
      personList.splice(index, 1);
      // بعمل ابديت  للوكل استوريدج
      localStorage.setItem("person", JSON.stringify(personList));
      displayPerson(personList);
      displayFavorites();
      displayEmergency();

      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  });
}
var personIndexToUpdate = -1;

function estUpPersonToUpdate(index) {
  personIndexToUpdate = index;
  console.log(index, personList[index]);
  personNameInput.value = personList[index].name;
  phonePhoneInput.value = personList[index].phone;
  personEmailInput.value = personList[index].email;
  personAddressInput.value = personList[index].address;
  for (var i = 0; i < personGroupInput.options.length; i++) {
    if (personGroupInput.options[i].text === personList[index].group) {
      personGroupInput.selectedIndex = i;
      break;
    }
  }
  personNotInput.value = personList[index].notes;
  personIMageInput.value = personList[index].image;
  favoriteCheck.checked = personList[index].isFavorite || false;
  imregeCheck.checked = personList[index].isImerg || false;
  personIMageInput.value = "";
  openForm();
}
function update() {
  personList[personIndexToUpdate].name = personNameInput.value;
  personList[personIndexToUpdate].phone = phonePhoneInput.value;
  personList[personIndexToUpdate].email = personEmailInput.value;
  personList[personIndexToUpdate].address = personAddressInput.value;
  personList[personIndexToUpdate].group =
    personGroupInput.options[personGroupInput.selectedIndex].text;
  personList[personIndexToUpdate].group = personGroupInput.value;
  personList[personIndexToUpdate].notes = personNotInput.value;
  personList[personIndexToUpdate].image = personIMageInput.value;
  personList[personIndexToUpdate].isFavorite = favoriteCheck.checked;
  personList[personIndexToUpdate].isImerg = imregeCheck.checked;
  localStorage.setItem("person", JSON.stringify(personList));
  displayPerson(personList);
  clearForm();
  closeForm();
  displayFavorites();
  displayEmergency();
  Swal.fire({
    title: "Updated ",
    text: "Contact details have been updated.",
    icon: "success",
    timer: 1500,
    showConfirmButton: false,
  });
}

function Search() {
  var term = SearchByName.value.trim().toUpperCase();

  var result = [];

  for (var i = 0; i < personList.length; i++) {
    var currentPerson = personList[i];

    if (
      (currentPerson.name || "").toUpperCase().includes(term) ||
      (currentPerson.phone || "").toUpperCase().includes(term) ||
      (currentPerson.email || "").toUpperCase().includes(term)
    ) {
      result.push(currentPerson);
    }
  }

  displayPerson(result);
}
var addModel = document.getElementById("addModel");
function openForm() {
  addModel.classList.add("show");
}
function closeForm() {
  addModel.classList.remove("show");
  clearForm();
}
function favorite(index) {
  if (personList[index].isFavorite == true) {
    personList[index].isFavorite = false;
  } else {
    personList[index].isFavorite = true;
  }

  localStorage.setItem("person", JSON.stringify(personList));
  displayPerson(personList);
  displayFavorites();
  displayEmergency();
}
function emergency(index) {
  if (personList[index].isImerg == true) {
    personList[index].isImerg = false;
  } else {
    personList[index].isImerg = true;
  }

  localStorage.setItem("person", JSON.stringify(personList));
  displayPerson(personList);
  displayEmergency();
}
function getFavorite() {
  var favorites = [];
  for (var i = 0; i < personList.length; i++) {
    if (personList[i].isFavorite) {
      favorites.push(personList[i]);
    }
  }
  return favorites;
}
function getImerg() {
  var imerganc = [];
  for (var i = 0; i < personList.length; i++) {
    if (personList[i].isImerg) {
      imerganc.push(personList[i]);
    }
  }
  return imerganc;
}
function displayFavorites() {
  var favoriteContainer = document.getElementById("favoriteContainer");
  var favList = getFavorite();
  if (favList.length == 0) {
    favoriteContainer.innerHTML = `<p class="text-center mb-0">No favorites yet</p>`;
    return;
  }
  var cartona = "";
  for (var i = 0; i < favList.length; i += 1) {
    var item = favList[i];
    // بشوف هو فردي ولا زوجي علشان الون الحرف
    var bgClass = i % 2 === 0 ? "odd-card" : "even-card";
    cartona += `
      <div class="fav-item ${bgClass} d-flex align-items-center justify-content-between p-2 ">
        
        <div class="d-flex align-items-center gap-2">
          <div class="liter d-flex align-items-center justify-content-center">
            ${item.name.charAt(0).toUpperCase()}
          </div>

          <div class="text d-flex flex-column align-items-start">
            <h2 class="mb-0 align-items-start">${item.name}</h2>
            <p class="mb-0">${item.phone}</p>
          </div>
        </div>

        <i class="fa-solid fa-phone"></i>
      </div>
    `;
  }
  favoriteContainer.innerHTML = cartona;
}
function displayEmergency() {
  var emergContainer = document.getElementById("emergencyContainer");
  var emergList = getImerg();
  if (emergList.length == 0) {
    emergContainer.innerHTML = `<p class="text-center mb-0">No emergency contacts</p>`;
    return;
  }
  var cartona = "";
  for (var i = 0; i < emergList.length; i += 1) {
    var item = emergList[i];
    // بشوف هو فردي ولا زوجي علشان الون الحرف
    var bgClass = i % 2 === 0 ? "odd-card" : "even-card";
    cartona += `
      <div class="fav-item ${bgClass} d-flex align-items-center justify-content-between p-2 ">
        
        <div class="d-flex align-items-center gap-2">
          <div class="liter d-flex align-items-center justify-content-center">
            ${item.name.charAt(0).toUpperCase()}
          </div>

          <div class="text d-flex flex-column align-items-start">
            <h2 class="mb-0 align-items-start">${item.name}</h2>
            <p class="mb-0">${item.phone}</p>
          </div>
        </div>

        <i class="fa-solid fa-phone"></i>
      </div>
    `;
  }
  emergContainer.innerHTML = cartona;
}
