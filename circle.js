let rad=[]
let ans_r=[]
let type;
let patern =["三角形","四角形","五角形","星形"]
let target=0;
let game_doing = 0;
let title = 0;
let operable = 0
let delay=0;
let select_turn=0;

window.onload = function Title(){
    operable=0
    title=0;
    type = 0
    select_turn=15;

    delay=0;
    DrTitleTri();
    DeltaTime();
    Size();
}

function mainTitle(){
    canvas_clear();
    title_tri(1);
    title_sq(1);
    title_pen(1);
    title_word(1)
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");
    ctx.font = "35px serif"
    ctx.fillText(">Press Enter<", 480 , 240);

    ctx.font = "35px serif"
    ctx.fillText("図形", 820 , 120);
    ctx.font = "50px serif"
    ctx.fillText(patern[type], 820 , 180);
    ctx.font = "40px serif"
    ctx.fillText("←     →", 820 , 220);

    ctx.font = "35px serif"
    ctx.fillText("ターン数", 140 , 120);
    ctx.font = "50px serif"
    ctx.fillText(select_turn, 140 , 180);
    ctx.font = "40px serif"
    ctx.fillText("↓       ↑", 140 , 180);
    ctx.closePath();
    ctx.fill();
    if(game_doing==1)requestAnimationFrame(mainTitle);
}

function canvas_clear(){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.fillStyle = "#ffffffff";
    ctx.closePath();
    ctx.fillRect(0,0,960,540);
}

function DrTitleTri(){
    canvas_clear();

    title_tri(delay);

    delay+=0.015;
    if(delay<1)requestAnimationFrame(DrTitleTri);
    else {
        delay = 0;
        requestAnimationFrame(DrTitleSq);
    }
}

function title_tri(x){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.strokeStyle = `rgba(0,225,255,${x})`;
    ctx.moveTo(180,200);
    ctx.lineTo(180+200*Math.sqrt(3)*Math.cos(1/3*Math.PI),200+300);
    ctx.lineTo(180-200*Math.sqrt(3)*Math.cos(1/3*Math.PI),200+300);
    ctx.lineTo(180,200);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = `rgba(0,0,0,${x})`;
    ctx.arc(180,400,200,0,2*Math.PI);
    ctx.closePath();
    ctx.stroke();
}

function DrTitleSq(){
    canvas_clear()
    
    title_tri(1);
    title_sq(delay);

    delay+=0.015;
    if(delay<1)requestAnimationFrame(DrTitleSq);
    else{
        delay = 0;
        requestAnimationFrame(DrTitlePen);
    }
}

function title_sq(x){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.strokeStyle = `rgba(0,225,255,${x})`;
    ctx.moveTo(540+160/Math.sqrt(2),450-160/Math.sqrt(2));
    ctx.lineTo(540+160/Math.sqrt(2),450+160/Math.sqrt(2));
    ctx.lineTo(540-160/Math.sqrt(2),450+160/Math.sqrt(2));
    ctx.lineTo(540-160/Math.sqrt(2),450-160/Math.sqrt(2));
    ctx.lineTo(540+160/Math.sqrt(2),450-160/Math.sqrt(2));
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = `rgba(0,0,0,${x})`;
    ctx.arc(540,450,160,0,2*Math.PI);
    ctx.closePath();
    ctx.stroke();
}

function DrTitlePen(){
    canvas_clear();

    title_tri(1);
    title_sq(1);
    title_pen(delay);

    delay+=0.015;
    if(delay<1)requestAnimationFrame(DrTitlePen);
    else{
        delay = 0;
        requestAnimationFrame(DrTitleWord);
    }
}

function title_pen(x){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.strokeStyle = `rgba(0,225,255,${x})`;
    ctx.moveTo(840,345);
    ctx.lineTo(840+140*Math.cos((1/2-2/5)*Math.PI),485-140*Math.sin((1/2-2/5)*Math.PI));
    ctx.lineTo(840+140*Math.cos((4/5-1/2)*Math.PI),485+140*Math.sin((4/5-1/2)*Math.PI));
    ctx.lineTo(840-140*Math.cos((4/5-1/2)*Math.PI),485+140*Math.sin((4/5-1/2)*Math.PI));
    ctx.lineTo(840-140*Math.cos((1/2-2/5)*Math.PI),485-140*Math.sin((1/2-2/5)*Math.PI));
    ctx.lineTo(840,345);
    ctx.closePath();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.strokeStyle = `rgba(0,0,0,${x})`;
    ctx.arc(840,485,140,0,2*Math.PI);
    ctx.closePath();
    ctx.stroke();
}

function DrTitleWord(){
    canvas_clear();

    title_tri(1);
    title_sq(1);
    title_pen(1);
    title_word(delay)

    delay+=0.01;
    if(delay<1)requestAnimationFrame(DrTitleWord);
    else{
        delay = 0;
        game_doing = 1;
        operable=1;
        requestAnimationFrame(mainTitle);
    }
}

function title_word(x){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.fillStyle = `rgba(0,0,0,${x})`;
    ctx.font = "140px serif"
    ctx.textAlign = "center";
    ctx.fillText("Circle", 480 , 160);
}

function Size(){
    let canvas = document.getElementById("canvas1");

    window_size=window.innerWidth*0.9;
    circle_r=window_size*200/960

    canvas.style.width=window_size+"px";
    canvas.style.height=window_size*9/16+"px"
    requestAnimationFrame(Size);
}

function Start(){
    for(let i = 0;i<720;i++){
        rad[i] = 200;
    }

    now_turn=1;
    game_doing = 0;
    target=0;

    if(type==0)tri();
    else if(type==1)squ();
    else if(type==2)pen();
    else if(type==3)star();
    mode = 0;
    width = 0;
    deep = 0;
    scat=1+5*((now_turn-1)/select_turn);
    ts=120*scat*Math.pow(-1,now_turn-1);
    ws=25*scat;
    ds=40*scat;
    Draw();
    Game();
}

let mode = 0;
let width = 0;
let deep = 0;
let scat = 1;
let ts=120*scat;
let ws=40*scat;
let ds=40*scat;
let now_turn=0;
function Game(){
    if(mode==0){
    width=0;
    target += -ts*delta;
    if(target>=720)target-=720;
    if(target<0)target+=720;
    }
    Arrow(Math.floor(target));
    
    if(mode==1){
    width += ws*delta;
    if(width>45 && ws>=0)ws=-ws;
    if(width<2 && ws<=0)ws=-ws;
    }
    Width_draw(Math.floor(target),Math.floor(width));

    if(mode==2){
        deep+=ds*delta;
        depth(Math.floor(target),Math.floor(width),deep);
        if(rad[Math.floor(target)]-deep<=10 && ds>0){
            ds=ds*-1;
            deep=rad[Math.floor(target)]-10;
        }
        if(deep<=0 && ds<0){
            ds=ds*-1;
            deep=0;
        }
    }

    if(mode==3){
        let edge = Math.floor(target) + Math.floor(width);
        for(let i = Math.floor(Math.floor(target)-Math.floor(width));i<=Math.floor(Math.floor(target)+Math.floor(width));i++){
            let j = i;
            if(j<0)j+=720;
            if(j>=720)j-=720;
            rad[j] = rad [j] - (-deep/Math.pow(edge-Math.floor(target) , 2) * Math.pow(i-Math.floor(target) , 2) +deep);
            if(rad[j]<10)rad[j]=10;
        }
        mode=0;
        width=0;
        deep=0;
        now_turn++;
        scat=1+5*((now_turn-1)/select_turn);
        ts=120*scat*Math.pow(-1,now_turn-1);
        ws=25*scat;
        ds=40*scat;
        if(now_turn-1>=select_turn)game_doing=2;
    }
    if (mode>3){
        
        mode=0;
    }
    if(game_doing==0)requestAnimationFrame(Game);
}

document.addEventListener('keydown',(e)=>{
    if(e.repeat)return;
    if(operable==1){
        if(game_doing == 0){
            if(e.key=="Enter"){
                if(mode<4)mode++;
            }
        }else if(game_doing == 1){
            if(e.key=="Enter"){
                title=1;
                BGM(1);
                Start();
            }
            if(e.code=="ArrowRight"){
                type+=1;
                if(type>=4)type=0;
            }if(e.code=="ArrowLeft"){
                type-=1;
                if(type<0)type=3;
            }
            if(e.code=="ArrowUp"){
                select_turn+=1;
                if(select_turn>=31)select_turn=30;
            }if(e.code=="ArrowDown"){
                select_turn-=1;
                if(select_turn<10)select_turn=10;
            }
        }else if(game_doing == 3){
            if(e.key=="Enter"){
                Reset();
            }
        }
    }
})

function BGM(x){
    const music = document.getElementById("bgm");
    music.volume=0.4;
    if(x==1){
        music.currentTime = 0;
        music.play();
    }
    if(x==0)music.pause()
}

function Reset(){
    game_doing=1;
    title=0;
    delay=0;
    operable=1;
    rad=[];
    ans_r=[];
    mainTitle();
}

function Arrow(i){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");
    ctx.beginPath();
    ctx.strokeStyle = "#000";
    ctx.fillStyle = "#1c1c1cff";
    ctx.moveTo(480+240*Math.cos(2*Pi(i/720)-Pi(1/2)),270-240*Math.sin(2*Pi(i/720)-Pi(1/2)));
    ctx.lineTo(480+270*Math.cos(2*Pi(i/720)-Pi(1/2)-Pi(1/72)),270-270*Math.sin(2*Pi(i/720)-Pi(1/2)-Pi(1/72)));
    ctx.lineTo(480+270*Math.cos(2*Pi(i/720)-Pi(1/2)+Pi(1/72)),270-270*Math.sin(2*Pi(i/720)-Pi(1/2)+Pi(1/72)));
    ctx.closePath();
    ctx.stroke();
    ctx.fill();

    ctx.beginPath();
    ctx.strokeStyle = "#ff0000ff";
    ctx.moveTo(480+240*Math.cos(2*Pi(i/720)-Pi(1/2)),270-240*Math.sin(2*Pi(i/720)-Pi(1/2)));
    ctx.lineTo(480+rad[i]*Math.cos(2*Pi(i/720)-Pi(1/2)),270-rad[i]*Math.sin(2*Pi(i/720)-Pi(1/2)));
    ctx.closePath();
    ctx.stroke();
}

function Width_draw(center,w){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");
    ctx.beginPath();
    ctx.strokeStyle = "#ff0000ff";
    for(let i = Math.floor(center-w);i<=Math.floor(center+w);i++){
        let j = i;
        if(j<0)j+=720;
        if(j>=720)j-=720;
        ctx.lineTo(480+rad[j]*Math.cos(2*Pi(j/720)-Pi(1/2)),270-rad[j]*Math.sin(2*Pi(j/720)-Pi(1/2)));
    }

    for(let i = Math.floor(center+w);i>=Math.floor(center-w);i--){
        let j = i;
        if(j<0)j+=720;
        if(j>=720)j-=720;
        ctx.lineTo(480+rad[j]*Math.cos(2*Pi(j/720)-Pi(1/2)),270-rad[j]*Math.sin(2*Pi(j/720)-Pi(1/2)));
    }
    ctx.closePath();
    ctx.stroke();
}

function depth(center,w,d){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");
    let edge = center + w;
    ctx.beginPath();
    for(let i = Math.floor(center-w);i<=Math.floor(center+w);i++){
        let j = i;
        if(j<0)j+=720;
        if(j>=720)j-=720;
        let r = rad [j] - (-d/Math.pow(edge-center , 2) * Math.pow(i-center , 2) +d);
        if(r<10)r=10;
        ctx.lineTo(480+r*Math.cos(2*Pi(j/720)-Pi(1/2)),270-r*Math.sin(2*Pi(j/720)-Pi(1/2)));
        }
    for(let i = Math.floor(center+w);i>=Math.floor(center-w);i--){
        let j = i;
        if(j<0)j+=720;
        if(j>=720)j-=720;
        let r = rad [j] - (-d/Math.pow(edge-center , 2) * Math.pow(i-center , 2) +d);
        if(r<10)r=10;
        ctx.lineTo(480+r*Math.cos(2*Pi(j/720)-Pi(1/2)),270-r*Math.sin(2*Pi(j/720)-Pi(1/2)));
        }
    ctx.closePath();
    ctx.stroke();
    
}

let delta = 0;
let last = performance.now();
function DeltaTime(){
    delta = (performance.now() - last)/1000;
    last = performance.now();
    requestAnimationFrame(DeltaTime);
}


function st(k,i){
    n=200*(Math.cos(2/5*Math.PI)/Math.cos(k-(Pi(2*i/720)+2/5*Math.PI)));
    return n;
}

function star(){
    for(let i = 0;i<720;i++){
        if(0<=i && i < 72 || 216<=i && i < 288){
            ans_r[i]=st(0,i);        }
        if(144<=i && i < 216 || 360<=i && i < 432){
            ans_r[i]=st(-2/5*Math.PI,i);
        }
        if(288<=i && i < 360 || 504<=i && i < 576){
            ans_r[i]=st(-4/5*Math.PI,i);
        }
        if(432<=i && i < 504 || 648<=i && i < 720){
            ans_r[i]=st(-6/5*Math.PI,i);
        }
        if(72<=i && i < 144 || 576<=i && i < 648){
            ans_r[i]=st(-8/5*Math.PI,i);
        }
    }
}

function gen(arg,arg1,arg2,r){
    let m=(Math.sin(arg2)-Math.sin(arg1))/(Math.cos(arg2)-Math.cos(arg1));
    ans= r*(m*Math.cos(arg1)-Math.sin(arg1))/(m*Math.cos(arg)-Math.sin(arg));
    return ans;
}

function tri(){
    for(let i = 0;i<720;i++){
        if(0<=i && i <= 240){
            ans_r[i]=200/(2*Math.cos(Pi(2*i/720)-Pi(1/3)));
        }else if(240<i && i <= 480){
            ans_r[i]=-200/(2*Math.cos(Pi(-2*i/720)));
        }else if(480<i && i <= 720){
            ans_r[i]=200/(2*Math.cos(Pi(2*i/720)+Pi(1/3)));
        }
    }
}

function squ(){
    for(let i = 0;i<720;i++){
        if(0<=i && i <= 90 || 630<=i && i <= 720){
            ans_r[i]=Math.sqrt(2)*100/Math.cos(Pi(2*i/720));
        }else if(90<i && i <= 270){
            ans_r[i]=-Math.sqrt(2)*100/Math.sin(Pi(2*i/720));
        }else if(270<i && i <= 450){
            ans_r[i]=-Math.sqrt(2)*100/Math.cos(Pi(2*i/720));
        }else{
            ans_r[i]=Math.sqrt(2)*100/Math.sin(Pi(2*i/720));
        }
    }
}

function pen(){
    for(let i = 0;i<720;i++){
        if(0<=i && i <= 144){
            ans_r[i]=200*Math.cos(Pi(1/5))/Math.cos(Pi(2*i/720)-Pi(1/5));
        }else if(144<i && i <= 288){
            ans_r[i]=200*Math.cos(Pi(1/5))/Math.cos(Pi(2*i/720)-Pi(3/5));
        }else if(288<i && i <= 432){
            ans_r[i]=200*Math.cos(Pi(1/5))/Math.cos(Pi(2*i/720)-Pi(5/5));
        }else if(432<i && i <= 576){
            ans_r[i]=200*Math.cos(Pi(1/5))/Math.cos(Pi(2*i/720)-Pi(7/5));
        }else{
            ans_r[i]=200*Math.cos(Pi(1/5))/Math.cos(Pi(2*i/720)-Pi(9/5));
        }
    }
}

let window_size;
let circle_r;
let base;
let difference;
let score;
function Draw(){
    let drawing=0;
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    canvas_clear();

    DrCircleAndAns(4/5-now_turn/select_turn);

    if(game_doing==0){
        ctx.beginPath();
        ctx.fillStyle = "#000";
        ctx.font = "30px serif"
        ctx.textAlign = "right";
        ctx.fillText("ターン数", 860, 100);
        ctx.font = "40px serif"
        ctx.fillText(`${now_turn}/${select_turn}`, 860, 140);
        ctx.closePath();
    }

    if(game_doing==2){
        base = 0;
        difference = 0;
        score = 0;
        for(let i = 0; i < 720; i++){
            if(ans_r[i]!==undefined && rad[i]!==undefined && isFinite(ans_r[i]) &&
    isFinite(rad[i])){
                base += 200 - ans_r[i];
                difference += Math.abs(rad[i]-ans_r[i]);
                }
        }
        score = 100*(1-difference/base);
        if(score<=0){score = 0}

        Result();

        drawing=1;
    }
    if(drawing==0)requestAnimationFrame(Draw);
}

function DrCircleAndAns(x){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.strokeStyle = `rgba(0,225,255,${x})`;
    ctx.moveTo(480,270-ans_r[0])
    for(let i = 1 ; i <720;i++){
        ctx.lineTo(480+ans_r[i]*Math.cos(2*Pi(i/720)-Pi(1/2)),270-ans_r[i]*Math.sin(2*Pi(i/720)-Pi(1/2)))
    }
    ctx.lineTo(480,270-ans_r[0])
    
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = "#000";
    ctx.moveTo(480,270-rad[0])
    for(let i = 1 ; i <720;i++){
        ctx.lineTo(480+rad[i]*Math.cos(2*Pi(i/720)-Pi(1/2)),270-rad[i]*Math.sin(2*Pi(i/720)-Pi(1/2)))
    }
    ctx.lineTo(480,270-rad[0])
    
    ctx.closePath();
    ctx.stroke();
}

function Result(){
    BGM(0);
    delay = 1;
    DrResultfin();

}

function DrResultfin(){
    canvas_clear();

    DrCircleAndAns(0);
    finish_text(delay);
    delay-=0.005;
    if(delay>-0.02)requestAnimationFrame(DrResultfin);
    else{
        delay = 0;
        requestAnimationFrame(DrResultAns);
    }
}

function finish_text(x){
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.fillStyle = "#000";
    ctx.font = "30px serif"
    ctx.textAlign = "right";
    ctx.fillText("ターン数", 860, 100);
    ctx.font = "40px serif"
    ctx.fillText(`${now_turn-1}/${select_turn}`, 860, 140);
    ctx.closePath();

    ctx.beginPath();
        ctx.fillStyle = `rgba(0,0,0,${x})`;
        ctx.font = "200px serif"
        ctx.textAlign = "center";
        ctx.fillText("finish!!", 480 , 320);
        ctx.closePath();
        ctx.fill()
    
}

function DrResultAns(){
    canvas_clear();

    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.fillStyle = "#000";
    ctx.font = "30px serif"
    ctx.textAlign = "right";
    ctx.fillText("ターン数", 860, 100);
    ctx.font = "40px serif"
    ctx.fillText(`${now_turn-1}/${select_turn}`, 860, 140);
    ctx.closePath();

    DrCircleAndAns(delay);
    delay+=0.02;
    if(delay<=2)requestAnimationFrame(DrResultAns);
    else{
        delay = 0;
        requestAnimationFrame(DrResultDif);
    }
}

function DrResultDif(){
    canvas_clear();

    DrCircleAndAns(1);

    
    
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.fillStyle = "#000";
    ctx.font = "30px serif"
    ctx.textAlign = "right";
    ctx.fillText("ターン数", 860, 100);
    ctx.font = "40px serif"
    ctx.fillText(`${now_turn-1}/${select_turn}`, 860, 140);
    ctx.closePath();

    ctx.beginPath();
    ctx.fillStyle = "#000";
    ctx.font = "45px serif";
    ctx.textAlign = "center";
    ctx.fillText(`総ズレ量:${Math.floor((difference+0.5)/100)}`, 480 - 340, 270);
    ctx.closePath();
    ctx.fill();

    delay+=0.01;
    if(delay<=0.75)requestAnimationFrame(DrResultDif);
    else{
        delay = 0;
        requestAnimationFrame(DrResultPer);
    }
}

function DrResultPer(){
    canvas_clear();

    DrCircleAndAns(1);
    
    let canvas = document.getElementById("canvas1");
    let ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.fillStyle = "#000";
    ctx.font = "30px serif"
    ctx.textAlign = "right";
    ctx.fillText("ターン数", 860, 100);
    ctx.font = "40px serif"
    ctx.fillText(`${now_turn-1}/${select_turn}`, 860, 140);
    ctx.closePath();
    
    ctx.beginPath();
    ctx.fillStyle = "#000";
    ctx.font = "45px serif"
    ctx.textAlign = "center";
    ctx.fillText(`総ズレ量:${Math.floor((difference+0.5)/100)}`, 480 - 340, 270);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.fillStyle = "#000";
    ctx.font = "45px serif"
    ctx.textAlign = "center";
    ctx.fillText(`一致率:${Math.floor(score+0.5)}%`, 480 + 340, 270);
    ctx.closePath();
    ctx.fill()

    delay+=0.01;
    if(delay<=0.75)requestAnimationFrame(DrResultPer);
    else{
        delay = 0;
        game_doing=3;
    }
}



function line(arg,arg1,arg2,r){
    p=r*r*Math.sin(arg2-arg1)/(r*Math.sin(arg-arg1)-r*Math.sin(arg-arg2));
    return p;
}

function Pi(n){
    return -Math.PI*n
}
