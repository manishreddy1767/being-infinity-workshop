var users = [
{
    "name":"John Doe","gender":"Male","image":"john.png"
}
,
{
    "name":"Jane Doe","gender":"Female","image":"jane.png"
}
]
var currID = 0
function toggleuser(){
    currID = (currID+1)%users.length
    username = document.getElementById("user-name")
    userimage = document.getElementById("user-image")
    usergender = document.getElementById("user-gender")
    username.innerHTML = users[currID].name
    userimage.src=users[currID].image
    usergender.innerHTML = users[currID].gender
}