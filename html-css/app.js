// --- Data Storage (localStorage as mock DB) ---
function getBooks() {
    return JSON.parse(localStorage.getItem('books') || '[]');
}
function setBooks(books) {
    localStorage.setItem('books', JSON.stringify(books));
}
function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}
function setUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}
function getBorrowedBooks() {
    return JSON.parse(localStorage.getItem('borrowedBooks') || '[]');
}
function setBorrowedBooks(arr) {
    localStorage.setItem('borrowedBooks', JSON.stringify(arr));
}
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
}
function setCurrentUser(user) {
    if(user) localStorage.setItem('currentUser', JSON.stringify(user));
    else localStorage.removeItem('currentUser');
}

// --- Categories ---
const CATEGORIES = [
    "Math", "English", "Philosophy", "Physics", "Entertainment", "Modern Knowledge"
];

// --- Initialization ---
function initData() {
    if (!localStorage.getItem('users')) {
        setUsers([
            {username: 'admin', password: 'admin123', role: 'ADMIN'},
            {username: 'librarian', password: 'librarian123', role: 'LIBRARIAN'}
        ]);
    }
    if (!localStorage.getItem('books')) setBooks([]);
    if (!localStorage.getItem('borrowedBooks')) setBorrowedBooks([]);
}
initData();

// --- App State ---
let appState = {
    page: 'home',
    msg: '',
    success: '',
    booksCategory: 'All',
    showChangePasswordOption: false,
    loginUsernameTried: '',
    borrowBookMsg: '',
    borrowSelectedCategory: '',
    returnBookCategory: '',
    removeBookCategory: ''
};

// --- Rendering ---
function render() {
    const app = document.getElementById('app');
    const user = getCurrentUser();

    app.innerHTML = `
        <img class="library-logo" src="images.png" alt="Library Logo" style="border-radius:100px;">
        ${
            appState.page === 'home' ? renderHome() :
            appState.page === 'login' ? renderLogin() :
            appState.page === 'signup' ? renderSignup() :
            appState.page === 'changePassword' ? renderChangePassword() :
            !user ? renderHome() :
            appState.page === 'menu' ? renderMenu(user) :
            appState.page === 'addBook' ? renderAddBook() :
            appState.page === 'viewBooks' ? renderViewBooks() :
            appState.page === 'borrowedSection' ? renderBorrowedSection() :
            appState.page === 'returnBook' ? renderReturnBook() :
            appState.page === 'removeBook' ? renderRemoveBook() :
            appState.page === 'accounts' ? renderAccounts(user) :
            ''
        }
    `;
}
function renderHome() {
    return `
    <h1>Library Management System</h1>
    <button class="menu-btn" onclick="goto('login')">Login as Admin</button>
    <button class="menu-btn" onclick="goto('signup')">Signup as New Admin</button>
    <button class="menu-btn" onclick="exitProgram()">Exit Program</button>
    ${appState.msg ? `<div class="msg">${appState.msg}</div>` : ''}
    `;
}
function renderLogin() {
    return `
    <h2>Admin Login</h2>
    <form onsubmit="login(event)">
        <div class="input-section">
            <label>Username:</label>
            <input type="text" id="login-username" required value="${appState.loginUsernameTried || ''}">
        </div>
        <div class="input-section">
            <label>Password:</label>
            <input type="password" id="login-password" required>
        </div>
        <button type="submit" class="menu-btn">Login</button>
        <button type="button" class="menu-btn" onclick="goto('home')">Back</button>
    </form>
    ${appState.msg ? `<div class="msg">${appState.msg}</div>` : ''}
    ${appState.showChangePasswordOption ? renderChangePasswordOption() : ''}
    `;
}
function renderChangePasswordOption() {
    return `
        <button class="menu-btn" style="background:#9e7c38;margin-top:0.6em;" onclick="goto('changePassword')">
            Forgot password? Change Password
        </button>
    `;
}
function renderChangePassword() {
    return `
    <h2>Change Password</h2>
    <form onsubmit="changePassword(event)">
        <div class="input-section">
            <label>Enter your username:</label>
            <input type="text" id="change-username" required value="${appState.loginUsernameTried || ''}">
        </div>
        <div class="input-section">
            <label>Enter new password:</label>
            <input type="password" id="change-new-password" required>
        </div>
        <button type="submit" class="menu-btn">Change Password</button>
        <button type="button" class="menu-btn" onclick="goto('login')">Back to Login</button>
    </form>
    ${appState.msg ? `<div class="msg">${appState.msg}</div>` : ''}
    ${appState.success ? `<div class="msg success">${appState.success}</div>` : ''}
    `;
}
function renderSignup() {
    return `
    <h2>Admin Signup</h2>
    <form onsubmit="signup(event)">
        <div class="input-section">
            <label>Username:</label>
            <input type="text" id="signup-username" required>
        </div>
        <div class="input-section">
            <label>Password:</label>
            <input type="password" id="signup-password" required>
        </div>
        <button type="submit" class="menu-btn">Signup</button>
        <button type="button" class="menu-btn" onclick="goto('home')">Back</button>
    </form>
    ${appState.msg ? `<div class="msg">${appState.msg}</div>` : ''}
    `;
}
function renderMenu(user) {
    return `
    <h2>Welcome, ${user.username} (ADMIN)</h2>
    <button class="menu-btn" onclick="goto('addBook')">Add Book</button>
    <button class="menu-btn" onclick="goto('viewBooks')">View All Books (with Status)</button>
    <button class="menu-btn" onclick="goto('borrowedSection')">Borrowed Section (View/Manage)</button>
    <button class="menu-btn" onclick="goto('returnBook')">Return Book</button>
    <button class="menu-btn" onclick="goto('removeBook')">Remove Book</button>
    <button class="menu-btn" onclick="goto('accounts')">Manage Accounts</button>
    <button class="menu-btn logout-btn" onclick="logout()">Logout</button>
    ${appState.msg ? `<div class="msg">${appState.msg}</div>` : ''}
    ${appState.success ? `<div class="msg success">${appState.success}</div>` : ''}
    `;
}
function renderAddBook() {
    return `
    <h2>Add Book</h2>
    <form onsubmit="addBook(event)">
        <div class="input-section">
            <label>Book ID:</label>
            <input type="number" id="add-book-id" required min="1">
        </div>
        <div class="input-section">
            <label>Book Title:</label>
            <input type="text" id="add-book-title" required>
        </div>
        <div class="input-section">
            <label>Category:</label>
            <select id="add-book-category" required>
                <option value="">Select Category</option>
                ${CATEGORIES.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
            </select>
        </div>
        <button type="submit" class="menu-btn">Add</button>
        <button type="button" class="menu-btn" onclick="goto('menu')">Back</button>
    </form>
    ${appState.msg ? `<div class="msg">${appState.msg}</div>` : ''}
    ${appState.success ? `<div class="msg success">${appState.success}</div>` : ''}
    `;
}
function renderViewBooks() {
    const books = getBooks();
    const currentCategory = appState.booksCategory || "All";
    const categories = ["All", ...CATEGORIES];

    let filteredBooks = (currentCategory === "All")
        ? books
        : books.filter(b => b.category === currentCategory);

    return `
    <h2>All Books</h2>
    <div class="category-tabs">
        ${categories.map(cat => `
            <button class="category-tab${currentCategory === cat ? ' active' : ''}" onclick="setBooksCategory('${cat}')">
                ${cat}
            </button>
        `).join('')}
    </div>
    <table>
        <thead>
            <tr>
                <th>ID</th><th>Title</th><th>Category</th><th>Status</th>
            </tr>
        </thead>
        <tbody>
            ${filteredBooks.length === 0
                ? `<tr><td colspan="4">No books${currentCategory === "All" ? " yet." : " for this category."}</td></tr>`
                : filteredBooks.map(book => `
                <tr>
                    <td>${book.id}</td>
                    <td>${book.title}</td>
                    <td>${book.category || ""}</td>
                    <td>
                        ${book.isAvailable
                            ? '<span class="status-available">Available</span>'
                            : '<span class="status-unavailable">Unavailable</span>'}
                    </td>
                </tr>
                `).join('')
            }
        </tbody>
    </table>
    <button class="menu-btn" onclick="goto('menu')">Back</button>
    `;
}
function renderBorrowedSection() {
    const borrowed = getBorrowedBooks();
    const books = getBooks();
    const availableBooks = books.filter(b => b.isAvailable);

    // For each borrowed record, attach the title from the books list
    const borrowedWithCategory = borrowed.map(b => {
        const book = books.find(book => book.id === b.bookId);
        return {
            ...b,
            title: book ? book.title : ""
        };
    });

    return `
    <h2>Borrowed Section</h2>
    <table>
        <thead>
            <tr>
                <th>Book ID</th><th>Title</th><th>Student Name</th><th>Student ID</th><th>Date/Time Borrowed</th>
            </tr>
        </thead>
        <tbody>
        ${
            borrowed.length === 0
                ? `<tr><td colspan="5">No books are currently borrowed.</td></tr>`
                : borrowedWithCategory.map(b => `
                    <tr>
                        <td>${b.bookId}</td>
                        <td>${b.title || ""}</td>
                        <td>${b.studentName}</td>
                        <td>${b.studentId}</td>
                        <td>${b.dateTime}</td>
                    </tr>
                `).join('')
        }
        </tbody>
    </table>
    <hr class="section-divider">
    <div class="section-title">Available Books</div>
    <table>
        <thead>
            <tr>
                <th>ID</th><th>Title</th><th>Category</th>
            </tr>
        </thead>
        <tbody>
            ${
                availableBooks.length === 0
                ? `<tr><td colspan="3">No available books.</td></tr>`
                : availableBooks.map(book => `
                <tr>
                    <td>${book.id}</td>
                    <td>${book.title}</td>
                    <td>${book.category || ""}</td>
                </tr>
                `).join('')
            }
        </tbody>
    </table>
    <button class="menu-btn" onclick="showBorrowForm()">Borrow Book</button>
    <button class="menu-btn" onclick="goto('menu')">Back</button>
    <div id="borrow-form-section"></div>
    `;
}
function renderBorrowForm() {
    const books = getBooks();
    const selectedCat = appState.borrowSelectedCategory;
    const availableBooks = selectedCat
        ? books.filter(b => b.isAvailable && b.category === selectedCat)
        : books.filter(b => b.isAvailable);

    return `
        <h3>Borrow Book</h3>
        <form onsubmit="borrowBook(event)">
            <div class="input-section">
                <label>Category:</label>
                <select id="borrow-category" onchange="changeBorrowCategory()" required>
                    <option value="">Select Category</option>
                    ${CATEGORIES.map(cat => `<option value="${cat}"${cat===selectedCat?' selected':''}>${cat}</option>`).join('')}
                </select>
            </div>
            <div class="input-section">
                <label>Book:</label>
                <select id="borrow-book-id" required>
                    <option value="">Select Book</option>
                    ${availableBooks.map(book => `
                        <option value="${book.id}">${book.title} (ID: ${book.id})</option>
                    `).join('')}
                </select>
            </div>
            <div class="input-section">
                <label>Student Name:</label>
                <input type="text" id="borrow-student-name" required>
            </div>
            <div class="input-section">
                <label>Student ID:</label>
                <input type="text" id="borrow-student-id" required>
            </div>
            <div class="input-section">
                <label>Student Email:</label>
                <input type="email" id="borrow-student-email" required>
            </div>
            <button type="submit" class="menu-btn">Borrow</button>
            <button type="button" class="menu-btn" onclick="hideBorrowForm()">Cancel</button>
        </form>
        ${appState.borrowBookMsg ? `<div class="msg">${appState.borrowBookMsg}</div>` : ''}
    `;
}

function borrowBook(e) {
    e.preventDefault();
    const bookId = parseInt(document.getElementById('borrow-book-id').value, 10);
    const studentName = document.getElementById('borrow-student-name').value.trim();
    const studentId = document.getElementById('borrow-student-id').value.trim();
    const studentEmail = document.getElementById('borrow-student-email').value.trim();
    let books = getBooks();
    let borrowedBooks = getBorrowedBooks();
    let book = books.find(b => b.id === bookId);
    if (!book) {
        appState.borrowBookMsg = 'Book does not exist.';
        render();
        document.getElementById('borrow-form-section').innerHTML = renderBorrowForm();
        return;
    }
    if (!book.isAvailable) {
        appState.borrowBookMsg = 'Book is not available.';
        render();
        document.getElementById('borrow-form-section').innerHTML = renderBorrowForm();
        return;
    }
    book.isAvailable = false;
    setBooks(books);
    const now = new Date();
    const dateTime = now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0') + ' ' +
        String(now.getHours()).padStart(2, '0') + ':' +
        String(now.getMinutes()).padStart(2, '0') + ':' +
        String(now.getSeconds()).padStart(2, '0');
    borrowedBooks.push({bookId, studentName, studentId, studentEmail, dateTime});
    setBorrowedBooks(borrowedBooks);
    appState.borrowBookMsg = 'Book has been borrowed.';
    render();
    document.getElementById('borrow-form-section').innerHTML = renderBorrowForm();
}

function renderBorrowedSection() {
    const borrowed = getBorrowedBooks();
    const books = getBooks();
    const availableBooks = books.filter(b => b.isAvailable);

    // For each borrowed record, attach the title from the books list
    const borrowedWithCategory = borrowed.map(b => {
        const book = books.find(book => book.id === b.bookId);
        return {
            ...b,
            title: book ? book.title : ""
        };
    });

    return `
    <h2>Borrowed Section</h2>
    <table>
        <thead>
            <tr>
                <th>Book ID</th><th>Title</th><th>Student Name</th><th>Student ID</th><th>Student Email</th><th>Date/Time Borrowed</th>
            </tr>
        </thead>
        <tbody>
        ${
            borrowed.length === 0
                ? `<tr><td colspan="6">No books are currently borrowed.</td></tr>`
                : borrowedWithCategory.map(b => `
                    <tr>
                        <td>${b.bookId}</td>
                        <td>${b.title || ""}</td>
                        <td>${b.studentName}</td>
                        <td>${b.studentId}</td>
                        <td>${b.studentEmail || ""}</td>
                        <td>${b.dateTime}</td>
                    </tr>
                `).join('')
        }
        </tbody>
    </table>
    <hr class="section-divider">
    <div class="section-title">Available Books</div>
    <table>
        <thead>
            <tr>
                <th>ID</th><th>Title</th><th>Category</th>
            </tr>
        </thead>
        <tbody>
            ${
                availableBooks.length === 0
                ? `<tr><td colspan="3">No available books.</td></tr>`
                : availableBooks.map(book => `
                <tr>
                    <td>${book.id}</td>
                    <td>${book.title}</td>
                    <td>${book.category || ""}</td>
                </tr>
                `).join('')
            }
        </tbody>
    </table>
    <button class="menu-btn" onclick="showBorrowForm()">Borrow Book</button>
    <button class="menu-btn" onclick="goto('menu')">Back</button>
    <div id="borrow-form-section"></div>
    `;
}

function renderReturnBook() {
    const books = getBooks();
    const borrowedBooks = getBorrowedBooks();

    // Get all unique categories from borrowed books for the dropdown
    const borrowedBookIds = borrowedBooks.map(b => b.bookId);
    const borrowedBooksData = books.filter(b => borrowedBookIds.includes(b.id));
    const categories = [...new Set(borrowedBooksData.map(b => b.category))];
    const selectedCategory = appState.returnBookCategory || "";

    // Filter for borrowed books in the selected category
    const borrowedBooksInCategory = selectedCategory
        ? borrowedBooksData.filter(b => b.category === selectedCategory)
        : [];

    return `
    <h2>Return Book</h2>
    <form onsubmit="returnBook(event)">
        <div class="input-section">
            <label>Category:</label>
            <select id="return-book-category" onchange="changeReturnBookCategory()" required>
                <option value="">Select Category</option>
                ${categories.map(cat => `<option value="${cat}"${cat===selectedCategory?' selected':''}>${cat}</option>`).join('')}
            </select>
        </div>
        <div class="input-section">
            <label>Book ID to Return:</label>
            <select id="return-book-id" required ${selectedCategory ? '' : 'disabled'}>
                <option value="">Select Book</option>
                ${borrowedBooksInCategory.map(book => `<option value="${book.id}">${book.title} (ID: ${book.id})</option>`).join('')}
            </select>
        </div>
        <button type="submit" class="menu-btn" ${selectedCategory ? '' : 'disabled'}>Return</button>
        <button type="button" class="menu-btn" onclick="goto('menu')">Back</button>
    </form>
    ${appState.msg ? `<div class="msg">${appState.msg}</div>` : ''}
    ${appState.success ? `<div class="msg success">${appState.success}</div>` : ''}
    `;
}
function renderRemoveBook() {
    const books = getBooks();
    // Get all unique categories from books for the dropdown
    const categories = [...new Set(books.map(b => b.category))];
    const selectedCategory = appState.removeBookCategory || "";

    // Filter books for the selected category
    const booksInCategory = selectedCategory
        ? books.filter(b => b.category === selectedCategory)
        : [];

    return `
    <h2>Remove Book</h2>
    <form onsubmit="removeBook(event)">
        <div class="input-section">
            <label>Category:</label>
            <select id="remove-book-category" onchange="changeRemoveBookCategory()" required>
                <option value="">Select Category</option>
                ${categories.map(cat => `<option value="${cat}"${cat===selectedCategory?' selected':''}>${cat}</option>`).join('')}
            </select>
        </div>
        <div class="input-section">
            <label>Book ID to Remove:</label>
            <select id="remove-book-id" required ${selectedCategory ? '' : 'disabled'}>
                <option value="">Select Book</option>
                ${booksInCategory.map(book => `<option value="${book.id}">${book.title} (ID: ${book.id})</option>`).join('')}
            </select>
        </div>
        <button type="submit" class="menu-btn" ${selectedCategory ? '' : 'disabled'}>Remove</button>
        <button type="button" class="menu-btn" onclick="goto('menu')">Back</button>
    </form>
    ${appState.msg ? `<div class="msg">${appState.msg}</div>` : ''}
    ${appState.success ? `<div class="msg success">${appState.success}</div>` : ''}
    `;
}
function renderAccounts(currentUser) {
    const users = getUsers();
    return `
    <h2>All Accounts</h2>
    <table>
        <thead>
            <tr>
                <th>Username</th>
                <th>Role</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            ${
                users.length === 0
                ? `<tr><td colspan="3">No accounts found.</td></tr>`
                : users.map(user => `
                    <tr>
                        <td>${user.username}</td>
                        <td>${user.role}</td>
                        <td>
                            <button class="small-btn delete" onclick="deleteAccount('${user.username}')" ${user.username === currentUser.username ? "disabled" : ""}>
                                Delete
                            </button>
                        </td>
                    </tr>
                `).join('')
            }
        </tbody>
    </table>
    <div style="font-size:0.96em;color:#b03a2e;margin-bottom:1em;">
        <b>Note:</b> You cannot delete the currently logged in account.
    </div>
    <button class="menu-btn" onclick="goto('menu')">Back</button>
    ${appState.msg ? `<div class="msg">${appState.msg}</div>` : ''}
    ${appState.success ? `<div class="msg success">${appState.success}</div>` : ''}
    `;
}

// --- Navigation and Actions ---
function goto(page) {
    appState.page = page;
    appState.msg = '';
    appState.success = '';
    appState.borrowBookMsg = '';
    if (page !== 'login') {
        appState.showChangePasswordOption = false;
        appState.loginUsernameTried = '';
    }
    if (page !== 'borrowedSection') {
        appState.borrowSelectedCategory = '';
    }
    if (page !== 'returnBook') {
        appState.returnBookCategory = '';
    }
    if (page !== 'removeBook') {
        appState.removeBookCategory = '';
    }
    render();
}
function setBooksCategory(cat) {
    appState.booksCategory = cat;
    render();
}
function exitProgram() {
    if (confirm('Are you sure you want to exit?')) {
        document.body.innerHTML = '<h1 style="text-align:center;margin-top:20vh;font-size:2.2em;color:#5d3a00;">System Closed.<br>Goodbye!</h1>';
    }
}
function login(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password && u.role === 'ADMIN');
    if (user) {
        setCurrentUser(user);
        appState.page = 'menu';
        appState.msg = '';
        appState.success = '';
        appState.showChangePasswordOption = false;
        appState.loginUsernameTried = '';
    } else {
        const userExists = users.some(u => u.username === username && u.role === 'ADMIN');
        appState.msg = 'Invalid admin credentials. Try again.';
        appState.success = '';
        if (userExists) {
            appState.showChangePasswordOption = true;
            appState.loginUsernameTried = username;
        } else {
            appState.showChangePasswordOption = false;
            appState.loginUsernameTried = '';
        }
    }
    render();
}
function changeBorrowCategory() {
    const cat = document.getElementById('borrow-category').value;
    appState.borrowSelectedCategory = cat;
    appState.borrowBookMsg = '';
    render();
    document.getElementById('borrow-form-section').innerHTML = renderBorrowForm();
}
function changeReturnBookCategory() {
    const cat = document.getElementById('return-book-category').value;
    appState.returnBookCategory = cat;
    appState.msg = '';
    appState.success = '';
    render();
}
function changeRemoveBookCategory() {
    const cat = document.getElementById('remove-book-category').value;
    appState.removeBookCategory = cat;
    appState.msg = '';
    appState.success = '';
    render();
}
function changePassword(e) {
    e.preventDefault();
    const username = document.getElementById('change-username').value.trim();
    const newPassword = document.getElementById('change-new-password').value.trim();
    let users = getUsers();
    const idx = users.findIndex(u => u.username === username && u.role === 'ADMIN');
    if (idx === -1) {
        appState.msg = "Admin username not found.";
        appState.success = '';
    } else {
        users[idx].password = newPassword;
        setUsers(users);
        appState.msg = '';
        appState.success = "Password changed successfully! You can now login.";
        setTimeout(() => {
            appState.success = '';
            appState.page = 'login';
            render();
        }, 1500);
    }
    render();
}
function signup(e) {
    e.preventDefault();
    const username = document.getElementById('signup-username').value.trim();
    const password = document.getElementById('signup-password').value.trim();
    const users = getUsers();
    if (users.some(u => u.username === username)) {
        appState.msg = 'Username already exists.';
    } else {
        users.push({username, password, role: 'ADMIN'});
        setUsers(users);
        appState.msg = 'Signup successful! Please log in.';
        appState.page = 'login';
    }
    render();
}
function logout() {
    setCurrentUser(null);
    appState.page = 'home';
    appState.msg = '';
    render();
}
function addBook(e) {
    e.preventDefault();
    const id = parseInt(document.getElementById('add-book-id').value, 10);
    const title = document.getElementById('add-book-title').value.trim();
    const category = document.getElementById('add-book-category').value;
    let books = getBooks();
    if (!category) {
        appState.msg = 'Please select a category.';
        appState.success = '';
    } else if (books.some(b => b.id === id)) {
        appState.msg = 'A book with the same ID already exists.';
        appState.success = '';
    } else {
        books.push({id, title, category, isAvailable: true});
        setBooks(books);
        appState.success = 'Book has been added.';
        appState.msg = '';
    }
    render();
}
function showBorrowForm() {
    appState.borrowBookMsg = '';
    render();
    document.getElementById('borrow-form-section').innerHTML = renderBorrowForm();
}
function hideBorrowForm() {
    appState.borrowBookMsg = '';
    render();
}
function borrowBook(e) {
    e.preventDefault();
    const bookId = parseInt(document.getElementById('borrow-book-id').value, 10);
    const studentName = document.getElementById('borrow-student-name').value.trim();
    const studentId = document.getElementById('borrow-student-id').value.trim();
    let books = getBooks();
    let borrowedBooks = getBorrowedBooks();
    let book = books.find(b => b.id === bookId);
    if (!book) {
        appState.borrowBookMsg = 'Book does not exist.';
        render();
        document.getElementById('borrow-form-section').innerHTML = renderBorrowForm();
        return;
    }
    if (!book.isAvailable) {
        appState.borrowBookMsg = 'Book is not available.';
        render();
        document.getElementById('borrow-form-section').innerHTML = renderBorrowForm();
        return;
    }
    book.isAvailable = false;
    setBooks(books);
    const now = new Date();
    const dateTime = now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0') + ' ' +
        String(now.getHours()).padStart(2, '0') + ':' +
        String(now.getMinutes()).padStart(2, '0') + ':' +
        String(now.getSeconds()).padStart(2, '0');
    borrowedBooks.push({bookId, studentName, studentId, dateTime});
    setBorrowedBooks(borrowedBooks);
    appState.borrowBookMsg = 'Book has been borrowed.';
    render();
    document.getElementById('borrow-form-section').innerHTML = renderBorrowForm();
}
function returnBook(e) {
    e.preventDefault();
    const bookId = parseInt(document.getElementById('return-book-id').value, 10);
    let books = getBooks();
    let borrowedBooks = getBorrowedBooks();
    let book = books.find(b => b.id === bookId);
    if (!book) {
        appState.msg = 'Book does not exist.';
        appState.success = '';
    } else if (book.isAvailable) {
        appState.msg = 'Book is not borrowed.';
        appState.success = '';
    } else {
        book.isAvailable = true;
        setBooks(books);
        borrowedBooks = borrowedBooks.filter(b => b.bookId !== bookId);
        setBorrowedBooks(borrowedBooks);
        appState.msg = '';
        appState.success = 'Book has been returned.';
    }
    appState.returnBookCategory = appState.returnBookCategory || '';
    render();
}
function removeBook(e) {
    e.preventDefault();
    const bookId = parseInt(document.getElementById('remove-book-id').value, 10);
    let books = getBooks();
    let borrowedBooks = getBorrowedBooks();
    if (!books.some(b => b.id === bookId)) {
        appState.msg = 'Book not found.';
        appState.success = '';
    } else {
        books = books.filter(b => b.id !== bookId);
        setBooks(books);
        borrowedBooks = borrowedBooks.filter(b => b.bookId !== bookId);
        setBorrowedBooks(borrowedBooks);
        appState.success = 'Book has been removed.';
        appState.msg = '';
    }
    appState.removeBookCategory = appState.removeBookCategory || '';
    render();
}
function deleteAccount(username) {
    let users = getUsers();
    const currentUser = getCurrentUser();
    if (username === currentUser.username) {
        appState.msg = "You cannot delete the currently logged in account.";
        appState.success = "";
        render();
        return;
    }
    if (window.confirm(`Are you sure you want to delete the account "${username}"?`)) {
        users = users.filter(u => u.username !== username);
        setUsers(users);
        appState.success = `Account "${username}" has been deleted.`;
        appState.msg = '';
    }
    render();
}

// --- Initial Render ---
render();
// Expose functions for global access
window.goto = goto;
window.setBooksCategory = setBooksCategory;
window.login = login;
window.signup = signup;
window.logout = logout;
window.addBook = addBook;
window.showBorrowForm = showBorrowForm;
window.hideBorrowForm = hideBorrowForm;
window.borrowBook = borrowBook;
window.returnBook = returnBook;
window.removeBook = removeBook;
window.exitProgram = exitProgram;
window.deleteAccount = deleteAccount;
window.changePassword = changePassword;
window.changeBorrowCategory = changeBorrowCategory;
window.changeReturnBookCategory = changeReturnBookCategory;
window.changeRemoveBookCategory = changeRemoveBookCategory;