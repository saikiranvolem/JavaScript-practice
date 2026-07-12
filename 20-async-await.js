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

async function asyncAwait() {
  try {
       const food = await prepareFood();
       console.log(food);

       const eat = await eatFood();
       console.log(eat);

       const school = await goToSchool();
       console.log(school);
    } catch (error) {
        console.error(error);
    }
}
asyncAwait();