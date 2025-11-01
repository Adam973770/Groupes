const displayMessage = msg => document.getElementById('content').textContent = msg;

const setup = () => {
    document.getElementById('aucun_groupe').addEventListener('click', () => selectGroup(0));
    document.getElementById('groupe_1').addEventListener('click', () => selectGroup(1));
    document.getElementById('groupe_2').addEventListener('click', () => selectGroup(2));
    document.getElementById('groupe_3').addEventListener('click', () => selectGroup(3));
    document.getElementById('groupe_4').addEventListener('click', () => selectGroup(4));
    document.getElementById('groupe_5').addEventListener('click', () => selectGroup(5));
    document.getElementById('groupe_6').addEventListener('click', () => selectGroup(6));
    createAllGroup();
    displayMessage('Prêt');
    displayListStudentWithNoGroup();
}

const createAllGroup = async () => {
    for (let i = 0; i <7; i++){
        const response = await fetch(`/groups/${i}/students`);
        if (!response.ok){
            const requestOptions = {
                method : 'POST',
                headers : { "Content-Type": "application/json" },
                body : JSON.stringify({group_number : i})
            }
            const response = await fetch('/groups/create', requestOptions);
            if (!response.ok){
                console.log('erreur setup création de tout les groupes');
            }
        }
    }
}

const selectGroup = async (groupNumber) => {
    try {
        const response = await fetch(`/groups/${groupNumber}/students`);
        if (!response.ok){
            const requestOptions = {
                method : 'POST',
                headers : { "Content-Type": "application/json" },
                body : JSON.stringify({group_number : groupNumber})
            }
            const response = await fetch('/groups/create', requestOptions);
            if (!response.ok){
                console.log('la response pour créer un nouveau groupe a pas marché');
            }
        }
        if (groupNumber !== 0) {
            displayListStudentGroups(groupNumber);
        }
        else {
            displayListStudentWithNoGroup();
        }
    }
    catch(errro){
        console.log(`il y a un probleme dans la selection du groupe${groupNumber}`);
    }
}

const displayListStudentGroups = async (groupNumber) => {
    const requestOptions = {
        method : 'GET'
    };
    const response = await fetch(`/groups/${groupNumber}/students`, requestOptions);
    const allStudent = await response.json();
    const listGroup = document.getElementById('list_groupe');
    listGroup.innerHTML = `<h2>Groupe ${groupNumber} :</h2>`;
    const studentList = document.createElement('div');
    allStudent.forEach(student => {
        const studentNode = document.createElement('div');
        studentNode.className = 'student';
        studentNode.textContent = `${student.name} ${student.firstName.join(', ')} ${student.student_number}`;
        const removeButton = document.createElement('button');
        removeButton.textContent = 'enlever du groupe';
        removeButton.addEventListener('click', () => removeStudent(student._id, groupNumber));
        studentNode.appendChild(removeButton);
        studentList.appendChild(studentNode);
    });
    listGroup.appendChild(studentList);
}

const removeStudent = async (studentId, groupNumber) => {
    const requestOptions = {
        method: 'PUT',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({group_number: 0})
    };
    if (groupNumber === 0){
        console.log(`cette étudiant n'as déjà pas de groupe`);
    }
    const response = await fetch(`/groups/${studentId}/remove`, requestOptions);
    if (response.ok){
        displayMessage(`Étudiant enlever du groupe ${groupNumber}`);
        await displayListStudentWithNoGroup();
        await displayListStudentGroups(groupNumber);
    }
    else {
        const errorMsg = await response.json();
        displayMessage(`problème remove group ${errorMsg}`);
    }
}

const displayListStudentWithNoGroup = async () => {
    const requestOptions = { method: 'GET' };
    const response = await fetch('/groups/0/students', requestOptions);
    
    if (!response.ok) {
        displayMessage("erreur affichage groupe");
        return;
    }
    const allStudents = await response.json();
    const listGroup = document.getElementById('list_groupe');
    listGroup.innerHTML = `<h2>Aucun Groupe</h2>`;
    const studentList = document.createElement('div');
    allStudents.forEach(student => {
        const studentNode = document.createElement('div');
        studentNode.className = 'student';
        studentNode.textContent = `${student.name} ${student.firstName.join(', ')} (${student.student_number})`;
        const assignButton = document.createElement('div');
        assignButton.className = 'assign_button';
        for (let i = 1; i <= 6; i++) {
            const button = document.createElement('button');
            button.textContent = `Group ${i}`;
            button.addEventListener('click', () => assignbutton(student, i));
            assignButton.appendChild(button);
        }
        studentNode.appendChild(assignButton);
        studentList.appendChild(studentNode);
    });

    listGroup.appendChild(studentList);
};

const assignbutton = async (student, groupNumber) => {
    const requestOptions = {
        method: 'PUT',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({group_number: groupNumber})
    };
    try {
        const response = await fetch(`/groups/${student._id}/assign`, requestOptions);
        if (response.ok){
            displayMessage(`Étudiant ${student.name} ${student.firstName.join(', ')} assigné au groupe ${groupNumber}`);
            //displayListStudentGroups(groupNumber);
            displayListStudentWithNoGroup();
        }
    }
    catch(error){
        console.log(`l'etudiant a été affecté au nouveau groupe`);
        displayMessage("erreur dans l'affectation de groupe de l'étudiant");
    }
}

setup();