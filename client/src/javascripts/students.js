const displayMessage = msg => document.getElementById('content').textContent = msg;
let update = false;
let updatingStudentId = null;

const setup = () => {
    document.getElementById('créer').addEventListener('click', () => {
        if (update) {
            updating();
        } else {
            createStudent();
        }
    });
    document.getElementById('vider').addEventListener('click', viderInput);
    displayMessage('Prêt');
    displayListStudent()
}

const capitalizeFirstLetter = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

const createStudent = async () => {
    const newStudentData = {
        name : document.getElementById('name').value,
        firstName : [document.getElementById('firstName').value],
        student_number : document.getElementById('student_number').value,
    };
    const body = JSON.stringify(newStudentData);
    const requestOptions = {
        method : 'POST',
        headers : {"Content-Type": "application/json"},
        body : body
    };
    const response = await fetch('/students/', requestOptions);
    if (response.ok){
        const createdStudent = await response.json();
        displayMessage(`L'étudiant ${document.getElementById('name').value.toUpperCase()} ${[capitalizeFirstLetter(document.getElementById('firstName').value)]} numéro ${document.getElementById('student_number').value} a été créée`);
        clearInput();
        displayListStudent();
    }
    else {
        const errorMsg = await response.json();
        displayMessage(`problème création ${errorMsg}`);
    }
}

const displayListStudent = async () => {
    const requestOptions = {
        method : 'GET'
    };
    const response = await fetch('/students/list', requestOptions);
    const allStudents = await response.json();
    const list = document.getElementById('section_tableau');
    list.textContent = '';
    allStudents.forEach(student => addToList(student, list));
}

const addToList = (student, list) => {
    const node = document.createElement('div');
    node.className = 'student';
    node.textContent = `${student.name} ${student.firstName.join(', ')} ${student.student_number}`;
    //node.addEventListener('mouseover', () => getStudent(student._id));
    deleteButton = document.createElement('button');
    deleteButton.className = 'delete';
    deleteButton.addEventListener('click', () => deleteStudent(student._id));
    deleteButton.textContent = 'X';
    node.appendChild(deleteButton);
    updateButton = document.createElement('button');
    updateButton.className = 'update';
    updateButton.addEventListener('click', () => updateStudent(student._id));
    updateButton.textContent = 'U';
    node.appendChild(updateButton);
    list.appendChild(node);
}

const getStudent = async studentId => {
    const requestOptions = {
        method : 'GET'
    };
    const response = await fetch(`/students/${studentId}`, requestOptions);
    const student = await response.json();
    displayMessage(JSON.stringify(student));
}

const deleteStudent = async studentId => {
    const requestOptions = {
        method : 'DELETE'
    };
    const response = await fetch(`/students/${studentId}`, requestOptions);
    if(response.ok) {
        displayMessage('suppression effectuée');
        displayListStudent();
    }
    else {
        displayMessage('problème de suppression');
    }
}

const updateStudent = async studentId => {
    const response = await fetch(`/students/${studentId}`, {method : 'GET'});
    if (!response.ok){
        displayMessage("L'étudiant n'existe pas");
    }
    const student = await response.json();
    document.getElementById('name').value = student.name;
    document.getElementById('firstName').value = student.firstName.join(', ');
    document.getElementById('student_number').value = student.student_number;
    document.getElementById('student_number').disabled = true;
    update = true;
    updatingStudentId = studentId;
    document.getElementById('créer').textContent = "Mettre à jour";
}

const updating = async () => {
    const updateStudent = {
        name: document.getElementById('name').value,
        firstName: document.getElementById('firstName').value.split(',').map(s => s.trim()),
        student_number: document.getElementById('student_number').value
    };
    const response = await fetch(`/students/${updatingStudentId}`, {
        method: 'PUT',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateStudent)
    });
    if (response.ok) {
        displayMessage("Étudiant mis à jour");
        clearInput();
        displayListStudent();
    } 
    else {
        const error = await response.json();
        displayMessage(`Erreur mise à jour: ${JSON.stringify(error)}`);
    }
}

const clearInput = () => {
    document.getElementById('name').value = '';
    document.getElementById('firstName').value = '';
    document.getElementById('student_number').value = '';
    document.getElementById('student_number').disabled = false;
    isUpdating = false;
    updatingStudentId = null;
    document.getElementById('créer').textContent = "Créer";
};

const viderInput = () => {
    document.getElementById('name').value = '';
    document.getElementById('firstName').value = '';
    document.getElementById('student_number').value = '';
    document.getElementById('student_number').disabled = false;
}

setup();