const users = JSON.parse(localStorage.getItem('heritageUsers')) || [
    { username: 'admin', password: 'admin123', email: 'admin@heritage.com', role: 'admin' },
    { username: 'guide1', password: 'guide123', email: 'guide@heritage.com', role: 'guide' },
    { username: 'creator1', password: 'creator123', email: 'creator@heritage.com', role: 'creator' }
];

function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    field.type = field.type === 'password' ? 'text' : 'password';
}

function toggleForm() {
    const signInForm = document.getElementById('signInForm');
    const signUpForm = document.getElementById('signUpForm');
    
    if (signInForm.style.display === 'none') {
        signInForm.style.display = 'block';
        signUpForm.style.display = 'none';
    } else {
        signInForm.style.display = 'none';
        signUpForm.style.display = 'block';
    }
}

function signIn(event) {
    event.preventDefault();
    
    const username = document.getElementById('signInUsername').value.trim();
    const password = document.getElementById('signInPassword').value;
    const role = document.getElementById('signInRole').value;
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
        alert('Invalid username or password!');
        return;
    }
    
    if (user.role !== role) {
        alert(`This account is registered as ${user.role}, not ${role}!`);
        return;
    }
    
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    alert(`Welcome back, ${username}!`);
    window.location.href = 'index.html';
}

function signUp(event) {
    event.preventDefault();
    
    const username = document.getElementById('signUpUsername').value.trim();
    const email = document.getElementById('signUpEmail').value.trim();
    const password = document.getElementById('signUpPassword').value;
    const confirmPassword = document.getElementById('signUpConfirmPassword').value;
    const role = document.getElementById('signUpRole').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (users.find(u => u.username === username)) {
        alert('Username already exists!');
        return;
    }
    
    if (users.find(u => u.email === email)) {
        alert('Email already registered!');
        return;
    }
    
    const newUser = { username, email, password, role };
    users.push(newUser);
    localStorage.setItem('heritageUsers', JSON.stringify(users));
    
    alert('Account created successfully! Please sign in.');
    toggleForm();
    
    document.getElementById('signUpUsername').value = '';
    document.getElementById('signUpEmail').value = '';
    document.getElementById('signUpPassword').value = '';
    document.getElementById('signUpConfirmPassword').value = '';
    document.getElementById('signUpRole').value = '';
}

window.onload = function() {
    const currentUser = sessionStorage.getItem('currentUser');
    if (currentUser) {
        window.location.href = 'index.html';
    }
};
