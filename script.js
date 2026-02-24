let successMsg =
    '<i class="fa-solid fa-circle-check"></i>Successfuly submitted.';
let errorMsg =
    '<i class="fa-solid fa-circle-xmark"></i>Please fix the error!';
let invalidMsg =
    '<i class="fa-solid fa-circle-exclamation"></i>Invalid input, check again.';

function showToast(message) {
    let toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerHTML = message;
    toastBox.appendChild(toast);

    if (message.includes("Success")) {
        toast.classList.add("success");
    }
    else if (message.includes("error")) {
        toast.classList.add("error");
    }
    else {
        toast.classList.add("invalid");
    }

    setInterval(() => {
        toast.remove();
    }, 5000);
}
