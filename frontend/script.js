var map = L.map('map').setView([18.6722,78.0958],13);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{ maxZoom:19 }
).addTo(map);

let markers=[];
let chart;

async function loadBins(){

const res = await fetch("http://localhost:3000/bins");
const bins = await res.json();

markers.forEach(m=>map.removeLayer(m));
markers=[];

let labels=[];
let data=[];

bins.forEach(bin=>{

labels.push(bin.name);
data.push(bin.level);

let color;

if(bin.level < 40){
color="green";
}
else if(bin.level < 80){
color="orange";
}
else{
color="red";

let alert = document.createElement("li");
alert.innerText = "Full bin at "+bin.name;
document.getElementById("alerts").appendChild(alert);

}

var marker = L.circleMarker(
[bin.lat,bin.lng],
{
radius:10,
color:color,
fillColor:color,
fillOpacity:1
}
).addTo(map);

marker.bindPopup(
"<b>"+bin.name+"</b><br>Fill Level: "+bin.level+"%"
);

markers.push(marker);

});

updateChart(labels,data);

calculateData();

}

function calculateData(){

let distance = 5;

document.getElementById("distance").innerText =
distance+" km";

let fuel = distance * 0.1 * 100;

document.getElementById("fuel").innerText =
fuel+" Rs";

let co2 = distance * 0.21;

document.getElementById("co2").innerText =
co2.toFixed(2)+" kg";

}

function updateChart(labels,data){

if(chart){
chart.destroy();
}

chart = new Chart(
document.getElementById("binChart"),
{
type:"bar",

data:{
labels:labels,

datasets:[
{
label:"Bin Level %",
data:data
}
]
}

});

}

loadBins();

setInterval(loadBins,5000);