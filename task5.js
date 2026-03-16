let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let timer;
let timeLeft = 1500;

let pieChart;
let weeklyChart;

/* ---------- NAVIGATION ---------- */

function showSection(id){
document.querySelectorAll("section").forEach(sec=>{
sec.classList.remove("active");
});

document.getElementById(id).classList.add("active");

if(id==="dashboard"){
setTimeout(()=>{
updateCharts();
},200);
}

if(id==="calendar"){
setTimeout(()=>{
loadCalendar();
},200);
}
}

/* ---------- TASK RENDER ---------- */

function renderTasks(){

const list = document.getElementById("taskList");
list.innerHTML="";

let completed = 0;

tasks.forEach((task,index)=>{

const li = document.createElement("li");

const span = document.createElement("span");
span.textContent = task.text;

if(task.done){
span.classList.add("completed");
completed++;
}

span.onclick=()=>{
tasks[index].done=!tasks[index].done;
saveTasks();
};

const del = document.createElement("button");
del.textContent="Delete";

del.onclick=()=>{
tasks.splice(index,1);
saveTasks();
};

li.appendChild(span);
li.appendChild(del);

list.appendChild(li);

});

updateProgress(completed);
updateDashboard(completed);
}

/* ---------- ADD TASK ---------- */

function addTask(){

const input=document.getElementById("taskInput");

if(input.value==="") return;

tasks.push({text:input.value,done:false});

input.value="";

saveTasks();
}

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
renderTasks();
}

/* ---------- PROGRESS ---------- */

function updateProgress(done){
let percent = tasks.length ? (done/tasks.length)*100 : 0;
document.getElementById("progressFill").style.width = percent + "%";
}

/* ---------- DASHBOARD ---------- */

function updateDashboard(done){

document.getElementById("totalTasks").textContent = tasks.length;
document.getElementById("completedTasks").textContent = done;
document.getElementById("pendingTasks").textContent = tasks.length-done;

updateCharts();
}

/* ---------- CHARTS ---------- */

function updateCharts(){

let done = tasks.filter(t=>t.done).length;
let pending = tasks.length-done;

/* PIE CHART */

const pieCanvas = document.getElementById("studyChart");

if(pieCanvas){

const ctx = pieCanvas.getContext("2d");

if(pieChart) pieChart.destroy();

pieChart = new Chart(ctx,{
type:"pie",
data:{
labels:["Completed","Pending"],
datasets:[{
data:[done,pending],
backgroundColor:["#22c55e","#ef4444"]
}]
}
});
}

/* WEEKLY CHART */

const weekCanvas = document.getElementById("weeklyChart");

if(weekCanvas){

const ctx2 = weekCanvas.getContext("2d");

if(weeklyChart) weeklyChart.destroy();

weeklyChart = new Chart(ctx2,{
type:"bar",
data:{
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[{
label:"Study Hours",
data:[2,3,1,4,2,3,5],
backgroundColor:"#4f46e5"
}]
},
options:{
scales:{
y:{beginAtZero:true}
}
}
});
}
}

/* ---------- TIMER ---------- */

function startTimer(){

clearInterval(timer);

timer=setInterval(()=>{

timeLeft--;

let m=Math.floor(timeLeft/60);
let s=timeLeft%60;

if(s<10) s="0"+s;

document.getElementById("time").textContent=m+":"+s;

if(timeLeft<=0){
clearInterval(timer);
alert("Study Session Completed!");
}

},1000);
}

function resetTimer(){
clearInterval(timer);
timeLeft=1500;
document.getElementById("time").textContent="25:00";
}

/* ---------- DARK MODE ---------- */

function toggleDark(){
document.body.classList.toggle("dark");
}

/* ---------- CALENDAR ---------- */

function loadCalendar(){

const calendarEl=document.getElementById("calendarView");

if(!calendarEl) return;

if(calendarEl.dataset.loaded) return;

const calendar=new FullCalendar.Calendar(calendarEl,{
initialView:"dayGridMonth",
dateClick:function(info){

let task=prompt("Enter study task");

if(task){
calendar.addEvent({
title:task,
start:info.dateStr
});
}
}
});

calendar.render();

calendarEl.dataset.loaded="true";
}

/* ---------- LOAD ---------- */

window.onload=function(){
renderTasks();
};