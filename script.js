const activityText = document.getElementById("activity")
const activityButton = document.getElementById("btn")
const container = document.getElementById("ctn")

activityButton.addEventListener('click', getActivity)

function getActivity(){
    fetch('https://apis.scrimba.com/bored/api/activity')
    .then(response => response.json())
    .then(data => {
        console.log(data)
        activityText.innerText = data.activity
        ctn.classList.add('active')
    })
     .catch(err => console.log(err));
}