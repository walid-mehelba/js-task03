
var webNameInput = document.getElementById('webNameInput');
var webUrlInput = document.getElementById('webUrlInput');

var allWebsites;

if(localStorage.getItem('websiteContainer')===null){
    allWebsites = [];
}else {
    allWebsites = JSON.parse(localStorage.getItem('websiteContainer'));
    display();
}

function addWebsite() {

    if(!webUrlInput.value.includes(`https://`)){
        webUrlInput.value = `https://` + webUrlInput.value
    }

    if(validateURL() && validateName()){
        var website = {
        name: webNameInput.value,
        URL: webUrlInput.value
    }

    allWebsites.push(website);
    localStorage.setItem('websiteContainer', JSON.stringify(allWebsites))
    display();
    clearInputData();
    }else {
        alert(`Site Name or Url is not valid, Please follow the rules below :
                Site name must contain at least 3 characters
                Site URL must be a valid one`)
    }

    
}

function display() {
    var disWebsite = ''
    
    for(var i = 0; i < allWebsites.length; i++){
        disWebsite += `<tr>
            <td scope="row">1</td>
            <td>${allWebsites[i].name}</td>
            <td>
            <a href="${allWebsites[i].URL}" target=_blank>
            <button class="btn btn-success">
                <i class="fa-solid fa-eye"></i>
                <span>Visit</span>
              </button></a>
            </td>
            <td>
              <button class="btn btn-danger" onclick="deleteWebsite(${i})">
                <i class="fa-solid fa-trash-can"></i>
                <span>Delete</span>
              </button>
            </td>
          </tr>`
    }

    document.getElementById('webData').innerHTML = disWebsite;
}

function clearInputData() {
    webNameInput.value = null;
    webUrlInput.value = null;
    webNameInput.classList.remove('is-valid');
    webUrlInput.classList.remove('is-valid');
}

function deleteWebsite(index) {
    allWebsites.splice(index, 1);
    localStorage.setItem('websiteContainer', JSON.stringify(allWebsites));
    display();
}

function validateURL(){
    var regexURL = /^(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/[a-zA-Z0-9]+\.[^\s]{2,}|[a-zA-Z0-9]+\.[^\s]{2,})$/i;
    var webUrl = webUrlInput.value;

    if(regexURL.test(webUrl)){
        webUrlInput.classList.add('is-valid');
        webUrlInput.classList.remove('is-invalid');
        return true;
    }else {
        webUrlInput.classList.add('is-invalid')
        webUrlInput.classList.remove('is-valid');
        return false;
    }
}

function validateName() {
    var regexName = /\w{3,}/;
    var webName = webNameInput.value;

    if(regexName.test(webName)){
        webNameInput.classList.add('is-valid');
        webNameInput.classList.remove('is-invalid');
        return true;
    }else {
        webNameInput.classList.add('is-invalid')
        webNameInput.classList.remove('is-valid');
        return false;
    }

}

