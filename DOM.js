
Object.assign(document.body.style, {
    margin: "0",
    padding: "0",
    height: "100vh",
    backgroundColor: "black",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
});

const div= document.getElementById("app");
console.log(div);
Object.assign(div.style, {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center"
});
const h1=document.createElement("h1");
h1.style.color="white";
let counter=0;
h1.textContent=`counter: ${counter}`;
h1.style.cssText+="color:white;";

const div2= document.createElement("div");
Object.assign(div2.style, {
    display:"flex",
    justifyContent: "center", 
     alignItems: "center"

});

div.append(h1,div2);
const button1=document.createElement("button");
button1.textContent="increment";
const bstyle=(btn)=>{
    Object.assign(btn.style, {
        margin: "10px",
        padding: "10px",
        fontSize: "20px"
    });
}
bstyle(button1);

const button2=document.createElement("button");
button2.textContent="decrement";
bstyle(button2);
div2.append(button1,button2);
button1.addEventListener("click",(e)=>{
    counter++;
    h1.textContent=`counter: ${counter}`;

});

button2.addEventListener("click",(e)=>{
    counter=Math.max(0,counter-1);
 
    h1.textContent=`counter: ${counter}`;
});