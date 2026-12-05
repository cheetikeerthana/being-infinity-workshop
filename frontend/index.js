const user=[
    {
    "name": "John Doe",
    "img": "john.png",
    "gender": "Male"
    },
    {
        "name": "Jane Doe",
        "img": "jane.png",
        "gender": "Female"
    },
]

var curid=0;
function toggleUser(){
if(curid==0){
    curid=1;
}else{
    curid=0;
}
const userName=document.getElementById("user-name");
userName.innerHTML=user[curid].name;
const userImage=document.getElementById("user-image");
userImage.src=user[curid].img;
const userGender=document.getElementById("user-gender");
userGender.innerHTML=user[curid].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data)
{
    const userName=document.getElementById("user-name");
    userName.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
    const userImage=document.getElementById("user-image");
    userImage.src=data.results[0].picture.large;
    const userGender=document.getElementById("user-gender");
    userGender.innerHTML=data.results[0].gender;
})

}