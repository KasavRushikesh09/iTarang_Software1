export async function autoSave(form:any){

try{

await fetch("/api/dealer-onboarding/save-draft",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(form)

})

}catch(err){

console.log("autosave error",err)

}

}