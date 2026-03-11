const institutions = {

"Brussels":[
{
name:"European Commission",
lat:50.8503,
lon:4.3517,
fact:"Proposes EU legislation and manages EU policy."
},
{
name:"Council of the European Union",
lat:50.8503,
lon:4.3517,
fact:"Represents the governments of EU member states."
},
{
name:"European Council",
lat:50.8503,
lon:4.3517,
fact:"Defines the EU’s political direction and priorities."
}
],

"Strasbourg":[
{
name:"European Parliament",
lat:48.5734,
lon:7.7521,
fact:"Hosts the plenary sessions of the European Parliament."
}
],

"Luxembourg":[
{
name:"Court of Justice of the EU",
lat:49.6116,
lon:6.1319,
fact:"Ensures EU law is interpreted and applied uniformly."
},
{
name:"European Court of Auditors",
lat:49.6116,
lon:6.1319,
fact:"Checks EU finances and spending."
},
{
name:"European Investment Bank",
lat:49.6116,
lon:6.1319,
fact:"Provides financing for EU investment projects."
}
],

"Frankfurt":[
{
name:"European Central Bank",
lat:50.1109,
lon:8.6821,
fact:"Manages the euro and EU monetary policy."
}
],

"Amsterdam":[
{
name:"European Medicines Agency",
lat:52.3676,
lon:4.9041,
fact:"Evaluates medicines for the EU."
}
],

"Helsinki":[
{
name:"European Chemicals Agency",
lat:60.1699,
lon:24.9384,
fact:"Regulates chemicals under EU law."
}
],

"Prague":[
{
name:"European Union Agency for the Space Programme",
lat:50.0755,
lon:14.4378,
fact:"Manages EU space initiatives like Galileo."
}
],

"Warsaw":[
{
name:"Frontex",
lat:52.2297,
lon:21.0122,
fact:"Coordinates EU border security."
}
],

"Vienna":[
{
name:"EU Agency for Fundamental Rights",
lat:48.2082,
lon:16.3738,
fact:"Provides research on human rights in the EU."
}
]

};

let discovered = [];

var map = L.map('map').setView([54,15],4);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
attribution:'Map data © OpenStreetMap'
}).addTo(map);

const institutionList = new Set();

for (let city in institutions){
institutions[city].forEach(inst => {
institutionList.add(inst.name);
});
}

const buttonContainer=document.getElementById("institutionButtons");

institutionList.forEach(inst =>{

let button=document.createElement("button");

button.innerText=inst;

button.onclick=function(){
checkAnswer(inst);
};

buttonContainer.appendChild(button);

});

function checkAnswer(instName){

let city=document.getElementById("cityInput").value;

if(!(city in institutions)){
alert("Unknown city.");
return;
}

let correct=false;

institutions[city].forEach(inst=>{

if(inst.name===instName){

correct=true;

addMarker(city,inst);

}

});

if(!correct){

let hint = confirm("Wrong institution. Do you want a hint?");

if(hint){

let possible = institutions[city].map(i => i.name).join(", ");

alert(city + " hosts: " + possible);

}

}

}

function addMarker(city,inst){

let key=city+inst.name;

if(discovered.includes(key)) return;

discovered.push(key);

let marker = L.marker([inst.lat,inst.lon]).addTo(map);

marker.bindPopup("⭐ "+city+"<br>"+inst.name);

updateTimeline(city,inst);

}

function updateTimeline(city,inst){

let container=document.getElementById("timeline");

let entry=document.createElement("div");

entry.className="timeline-entry";

entry.innerHTML=
"⭐ "+city+" — "+inst.name+
"<br><small>"+inst.fact+"</small>";

container.appendChild(entry);

}

function revealAll(){

for(let city in institutions){

institutions[city].forEach(inst=>{

addMarker(city,inst);

});

}

}