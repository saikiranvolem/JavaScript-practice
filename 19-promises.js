/*function prepareFood(next){
    setTimeout(() => {
        console.log("Food is Prepared");
        next();  
    }, 3000);
}

function eatFood(next){
    setTimeout(() => {
        console.log("Food is Eaten");
        next(); 
    }, 2000);
}

function goToSchool(next){
    setTimeout(() => {
        console.log("Went to School");   
    }, 1500);
};
prepareFood(() => {
    eatFood(() => {
        goToSchool();
    });
});*/

function prepareFood(){
    let isFoodReady = true;
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(isFoodReady){
                resolve("Food is Prepared");
            }else{
                reject("Failed to prepare food");
            }
        }, 3000);
    });
}

function eatFood(){
    return new Promise((resolve, reject) => {
        let isFoodEaten = false;
        setTimeout(() => {
            if(isFoodEaten){
                resolve("Food is Eaten");
            } else {
                reject("Didn't eat food");
            }
        }, 2000);
    });
}

function goToSchool(){
    let isSchoolOpen = true;
    return new Promise((resolve, reject) => {
        setTimeout(() => {
          if(isSchoolOpen){
            resolve("Went to School"); 
          }else{
            reject("school is closed today");
          }
        }, 1500);
    });
}
prepareFood().then((value) => {
    console.log(value);
    return eatFood();
}).then((value) => {
    console.log(value);
    return goToSchool();
}).then((value) => {
    console.log(value);
    console.log("all promises resolved");
}).catch((error) => {
    console.log(error);
}).finally(() =>{
    console.log("all promises resolved or rejected")
});