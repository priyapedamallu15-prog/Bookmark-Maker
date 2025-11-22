let bookmarkFormEl = document.getElementById("bookmarkForm");
let siteNameInputEl = document.getElementById("siteNameInput");
let siteUrlInputEl = document.getElementById("siteUrlInput");
let siteNameErrMsgEl = document.getElementById("siteNameErrMsg");
let siteUrlErrMsgEl = document.getElementById("siteUrlErrMsg");
let bookmarksListEl = document.getElementById("bookmarksList");
let submitBtnEl = document.getElementById("submitBtn");

let formData = {
    name: "",
    url: ""
};

siteNameInputEl.addEventListener("change", function(event) {
    if (event.target.value === "") {
        siteNameErrMsgEl.textContent = "Required*";
    } else {
        siteNameErrMsgEl.textContent = "";
    }
    formData.name = event.target.value;
});

siteUrlInputEl.addEventListener("change", function(event) {
    if (event.target.value === "") {
        siteUrlErrMsgEl.textContent = "Required*";
    } else {
        siteUrlErrMsgEl.textContent = "";
    }
    formData.url = event.target.value;
});

function validateFormData(formData) {
    let {
        name,
        url
    } = formData;
    if (name === "") {
        siteNameErrMsgEl.textContent = "Required*";
    }
    if (url === "") {
        siteUrlErrMsgEl.textContent = "Required*";
    }
}

function submitFormData(formData) {
    let {
        name,
        url
    } = formData;
    if (name !== "" && url !== "") {
        let listItemEl1 = document.createElement("li");
        bookmarksListEl.appendChild(listItemEl1);

        let listHeadingEl = document.createElement("h1");
        listHeadingEl.textContent = name;
        listItemEl1.appendChild(listHeadingEl);

        let listAnchorEl = document.createElement("a");
        listAnchorEl.textContent = url;
        listAnchorEl.setAttribute("href", url);
        listAnchorEl.setAttribute("target", "_blank");
        listItemEl1.appendChild(listAnchorEl);
    }
}

bookmarkFormEl.addEventListener("submit", function(event) {
    event.preventDefault();
    validateFormData(formData);
    submitFormData(formData);
});