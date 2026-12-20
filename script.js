function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

var allGrids = [];
var mazeBox = document.getElementById('mazeBox');
var size = prompt('Enter size of Maze',20);
var currentPath = 0, generate, startEndRange = 1;
var playAble = false;
var myObj, endID;
var moveInter;

var style = document.createElement('style');
style.type = 'text/css';
style.innerHTML = ':root{--mazeSize: '+size+'; --gridSize: calc(500px/'+size+');}';
document.head.appendChild(style);

var up = document.getElementById('up');
var down = document.getElementById('down');
var left = document.getElementById('left');
var right = document.getElementById('right');

if (size <= 7)
	startEndRange = 1;
else if (size <= 15)
	startEndRange = 2;
else if (size <= 30)
	startEndRange = 5;
else
	startEndRange = 7;

var a = Math.round(Math.random()), r1 = 0, r2 = 0;
if (a == 1) {
	r1 = 0;
	r2 = Math.floor(Math.random()*startEndRange);
}
else{
	r2 = 0;
	r1 = Math.floor(Math.random()*startEndRange);
}

var obj = {x:r1, y:r2};
var path = [[obj.x,obj.y]];
var coord = [];

function createGrid(i,j){
	allGrids[i][j] = document.createElement('div');
	allGrids[i][j].classList.add('grid','ub','db','lb','rb');
	allGrids[i][j].id = i+'-'+j;
	mazeBox.appendChild(allGrids[i][j]);
	//allGrids[i][j].innerHTML = i+','+j;
}

for(var i=0; i<size; i++){
	allGrids[i] = [];
	for(var j=0; j<size; j++){
		createGrid(i,j);
	}
}
allGrids[obj.x][obj.y].classList.add('visited','obj','start');



function isInvalid(i,j){
	return (i < 0 || i >= size ||
			j < 0 || j >= size);
}

function isVisited(i,j){
	return (allGrids[i][j].classList.contains('visited'));
}

async function generateMaze(){
	if (document.getElementsByClassName('grid').length == document.getElementsByClassName('visited').length) {
		window.cancelAnimationFrame(generate);
		createEnd();
		return;
	}
	var dirs = '';
	try{
		if (!isInvalid(obj.x-1,obj.y))
			if(!isVisited(obj.x-1,obj.y))
				dirs += 'u';
		if (!isInvalid(obj.x+1,obj.y))
			if(!isVisited(obj.x+1,obj.y))
				dirs += 'd';
		if (!isInvalid(obj.x,obj.y-1))
			if(!isVisited(obj.x,obj.y-1))
				dirs += 'l';
		if (!isInvalid(obj.x,obj.y+1))
			if(!isVisited(obj.x,obj.y+1))
				dirs += 'r';
	}
	catch(e){}

	var newGrid = [];
	var rand = Math.floor(Math.random()*(dirs.length)+1);
	if (dirs.length > 0) {
		switch(dirs[rand-1]){
			case 'u':
				newGrid = {
					x: obj.x-1,
					y: obj.y
				};
				allGrids[obj.x][obj.y].classList.remove('ub');
				allGrids[newGrid.x][newGrid.y].classList.remove('db');
			break;
			case 'd':
				newGrid = {
					x: obj.x+1,
					y: obj.y
				};
				allGrids[obj.x][obj.y].classList.remove('db');
				allGrids[newGrid.x][newGrid.y].classList.remove('ub');
			break;
			case 'l':
				newGrid = {
					x: obj.x,
					y: obj.y-1
				};
				allGrids[obj.x][obj.y].classList.remove('lb');
				allGrids[newGrid.x][newGrid.y].classList.remove('rb');
			break;
			case 'r':
				newGrid = {
					x: obj.x,
					y: obj.y+1
				};
				allGrids[obj.x][obj.y].classList.remove('rb');
				allGrids[newGrid.x][newGrid.y].classList.remove('lb');
			break;
		}
		allGrids[obj.x][obj.y].classList.remove('obj');
		obj = {
			x: newGrid.x,
			y: newGrid.y
		};
		allGrids[obj.x][obj.y].classList.add('obj');
		allGrids[obj.x][obj.y].classList.add('visited');
		path.push([obj.x,obj.y]);
		currentPath = path.length-1;
	}
	else{
		reversePath();
	}
	//await sleep(200);
	generate = window.requestAnimationFrame(generateMaze);
}


function reversePath(){
	allGrids[obj.x][obj.y].classList.remove('obj');
	currentPath--;
	obj = {
		x: path[currentPath][0],
		y: path[currentPath][1]
	};
	allGrids[obj.x][obj.y].classList.add('obj');
}

function createEnd(){
	if ((obj.x == size-1 && obj.y <= size-1 && obj.y >= size-startEndRange) ||
		(obj.x <= size-1 && obj.x >= size-startEndRange && obj.y == size-1)) {
		window.cancelAnimationFrame(generate);
		endID = obj.x+'_'+obj.y;
		playAble = true;

		myObj = document.createElement('div');
		myObj.classList.add('me');
		var objID = path[0][0]+'_'+path[0][1];
		myObj.id = objID;
		var gridID = path[0][0]+'-'+path[0][1];
		var startGrid = document.getElementById(gridID);
		startGrid.classList.add('myObj');
		startGrid.appendChild(myObj);
		return;
	}
	else{
		reversePath();
	}
	generate = window.requestAnimationFrame(createEnd);
}

generateMaze();

function moveObj(x,y){
	var myGrid = document.getElementsByClassName('myObj')[0];
	myObj.remove();
	myObj = document.createElement('div');
	myObj.classList.add('me');
	var objID = x+'_'+y;
	var gridID = x+'-'+y;
	myObj.id = objID;
	myGrid.classList.remove('myObj');
	var newGrid = document.getElementById(gridID);
	newGrid.classList.add('myObj');
	newGrid.appendChild(myObj);

	if(objID == endID){
		playAble = false;
		setTimeout(function(){
			alert('You Won!')
		},200);
	}
}

document.onkeydown = function(e){
	if (playAble) {
		var objID = myObj.id.split('_');
		var myGrid = document.getElementsByClassName('myObj')[0];
		var i = parseInt(objID[0]), j = parseInt(objID[1]);

		if (e.keyCode == 37) { // left
			var x = i, y = j-1;
			if (!isInvalid(x,y) && !myGrid.classList.contains('lb')) {
				moveObj(x,y);
			}
		}

		if (e.keyCode == 38) { // up
			var x = i-1, y = j;
			if (!isInvalid(x,y) && !myGrid.classList.contains('ub')) {
				moveObj(x,y);
			}
		}

		if (e.keyCode == 39) { // right
			var x = i, y = j+1;
			if (!isInvalid(x,y) && !myGrid.classList.contains('rb')) {
				moveObj(x,y);
			}
		}

		if (e.keyCode == 40) { // down
			var x = i+1, y = j;
			if (!isInvalid(x,y) && !myGrid.classList.contains('db')) {
				moveObj(x,y);
			}
		}
	}
};

function buttonMove(e){
	if (playAble) {
		var objID = myObj.id.split('_');
		var myGrid = document.getElementsByClassName('myObj')[0];
		var i = parseInt(objID[0]), j = parseInt(objID[1]);

		if (e.target == up || up.contains(e.target)) {
			clearInterval(moveInter);
			if (!isInvalid(i-1,j) && !myGrid.classList.contains('ub')){
				var x = i-1, y = j;
				moveObj(x,y);
				i = x; j= y;
				moveInter = setInterval(function(){
					var myGrid = document.getElementsByClassName('myObj')[0];
					if (!isInvalid(i-1,j) && !myGrid.classList.contains('ub')){
						var x = i-1, y = j;
						i = x; j = y;
						moveObj(x,y);
					}
					else{
						clearInterval(moveInter);
					}
				},100);
			}
		}

		if (e.target == down || down.contains(e.target)) {
			clearInterval(moveInter);
			if (!isInvalid(i+1,j) && !myGrid.classList.contains('db')){
				var x = i+1, y = j;
				moveObj(x,y);
				i = x; j= y;
				moveInter = setInterval(function(){
					var myGrid = document.getElementsByClassName('myObj')[0];
					if (!isInvalid(i+1,j) && !myGrid.classList.contains('db')){
						var x = i+1, y = j;
						i = x; j = y;
						moveObj(x,y);
					}
					else{
						clearInterval(moveInter);
					}
				},100);
			}
		}

		if (e.target == left || left.contains(e.target)) {
			clearInterval(moveInter);
			if (!isInvalid(i,j-1) && !myGrid.classList.contains('lb')){
				var x = i, y = j-1;
				moveObj(x,y);
				i = x; j= y;
				moveInter = setInterval(function(){
					var myGrid = document.getElementsByClassName('myObj')[0];
					if (!isInvalid(i,j-1) && !myGrid.classList.contains('lb')){
						var x = i, y = j-1;
						i = x; j = y;
						moveObj(x,y);
					}
					else{
						clearInterval(moveInter);
					}
				},100);
			}
		}

		if (e.target == right || right.contains(e.target)) {
			clearInterval(moveInter);
			if (!isInvalid(i,j+1) && !myGrid.classList.contains('rb')){
				var x = i, y = j+1;
				moveObj(x,y);
				i = x; j= y;
				moveInter = setInterval(function(){
					var myGrid = document.getElementsByClassName('myObj')[0];
					if (!isInvalid(i,j+1) && !myGrid.classList.contains('rb')){
						var x = i, y = j+1;
						i = x; j = y;
						moveObj(x,y);
					}
					else{
						clearInterval(moveInter);
					}
				},100);
			}
		}
	}
}

document.ontouchstart = function(e){
	buttonMove(e);
};
document.ontouchend = function(){
	clearInterval(moveInter);
};
document.onmousedown = function(e){
	if (e.buttons !== 1) return;
	buttonMove(e);
};
document.onmouseup = function(){
	clearInterval(moveInter);
};