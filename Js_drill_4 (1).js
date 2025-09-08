const users = {
    "John": {
        age: 24,
        desgination: "Senior Golang Developer",
        interests: ["Chess, Reading Comics, Playing Video Games"],
        qualification: "Masters",
        nationality: "Greenland"
    },
    "Ron": {
        age: 19,
        desgination: "Intern - Golang",
        interests: ["Video Games"],
        qualification: "Bachelor",
        nationality: "UK"
    },
    "Wanda": {
        age: 24,
        desgination: "Intern - Javascript",
        interests: ["Piano"],
        qualification: "Bachaelor",
        nationality: "Germany"
    },
    "Rob": {
        age: 34,
        desgination: "Senior Javascript Developer",
        interests: ["Walking his dog, Cooking"],
        qualification: "Masters",
        nationality: "USA"
    },
    "Pike": {
        age: 23,
        desgination: "Python Developer",
        interests: ["Listing Songs, Watching Movies"],
        qualification: "Bachaelor's Degree",
        nationality: "Germany"
    }
}


// Q1 Find all users who are interested in playing video games.

function getInterestedUsers(){

    const allUsers = [];

    for(let user in users){
        let interests = users[user].interests;

        for(let interest of interests){
            if(interest.toLowerCase().includes("video games")){
                allUsers.push(user);
                break;
            }
        }
    }
    console.log(allUsers);
}

getInterestedUsers();



// Q2 Find all users staying in Germany.
function getStayingUsers(){
    const allStayingUsers = [];

    for(let name in users){
        let nationality = users[name].nationality;

        if(nationality === 'Germany'){
            allStayingUsers.push(name);
        }
    }

    console.log(allStayingUsers);
}

getStayingUsers();


// Q3 Find all users with masters Degree.
function getMasterUsers(){
    const allMasterUsers = [];

    for(let name in users){
        let qualification = users[name].qualification;

        if(qualification === 'Masters'){
            allMasterUsers.push(name);
        }
    }

    console.log(allMasterUsers);
}

getMasterUsers();


// Q4 Group users based on their Programming language mentioned in their designation.

function groupedPeople(){
    let groupedPeopleData = {};

    for(let name in users){
        let desgination = users[name].desgination;
        let language = "others"

        if(desgination.toLowerCase().includes('javascript')){
            language = "JavaScript";
        }
        else if(desgination.toLowerCase().includes('python')){
            language = "Python";
        }
        else if(desgination.toLowerCase().includes('golang')){
            language = "Golang";
        }

        if(!groupedPeopleData[language]){
            groupedPeopleData[language] = [];
        }

        groupedPeopleData[language].push(name);
    }

    console.log(groupedPeopleData);
}


groupedPeople();


