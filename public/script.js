// ====================================
// CAR DEALERSHIP MANAGEMENT SYSTEM
// Core JavaScript Functionality
// ====================================

// ====================================
// SAMPLE DATA
// ====================================

let managers = [
    { id: 1, firstName: 'John', lastName: 'Smith', hireDate: '2022-01-15', salary: 85000, department: 'Operations' },
    { id: 2, firstName: 'Sarah', lastName: 'Johnson', hireDate: '2021-06-20', salary: 90000, department: 'Sales' },
    { id: 3, firstName: 'Michael', lastName: 'Brown', hireDate: '2020-11-10', salary: 88000, department: 'Finance' }
];

let managerPhones = [
    { id: 1, managerId: 1, phoneNumber: '555-0101', phoneType: 'Mobile' },
    { id: 2, managerId: 1, phoneNumber: '555-0102', phoneType: 'Office' },
    { id: 3, managerId: 2, phoneNumber: '555-0103', phoneType: 'Mobile' }
];

let employees = [
    { id: 1, firstName: 'Tom', lastName: 'Wilson', hireDate: '2023-03-10', salary: 45000, department: 'Sales', managerId: 1 },
    { id: 2, firstName: 'Emma', lastName: 'Davis', hireDate: '2022-08-15', salary: 48000, department: 'Sales', managerId: 2 },
    { id: 3, firstName: 'David', lastName: 'Miller', hireDate: '2021-12-01', salary: 50000, department: 'Service', managerId: 1 }
];

let employeePhones = [
    { id: 1, employeeId: 1, phoneNumber: '555-0201', phoneType: 'Mobile' },
    { id: 2, employeeId: 2, phoneNumber: '555-0202', phoneType: 'Mobile' },
    { id: 3, employeeId: 3, phoneNumber: '555-0203', phoneType: 'Office' }
];

let customers = [
    { id: 1, firstName: 'Alice', lastName: 'Anderson', email: 'alice@email.com', city: 'New York', registrationDate: '2023-05-20' },
    { id: 2, firstName: 'Bob', lastName: 'Baker', email: 'bob@email.com', city: 'Los Angeles', registrationDate: '2023-06-15' },
    { id: 3, firstName: 'Catherine', lastName: 'Clark', email: 'catherine@email.com', city: 'Chicago', registrationDate: '2023-07-10' }
];

let customerPhones = [
    { id: 1, customerId: 1, phoneNumber: '555-0301', phoneType: 'Mobile' },
    { id: 2, customerId: 2, phoneNumber: '555-0302', phoneType: 'Home' },
    { id: 3, customerId: 3, phoneNumber: '555-0303', phoneType: 'Mobile' }
];

let cars = [
    { id: 1, brand: 'Toyota', model: 'Camry', year: 2023, color: 'Blue', price: 28000, vin: 'VIN123456789', mileage: 5000 },
    { id: 2, brand: 'Honda', model: 'Civic', year: 2023, color: 'Red', price: 26000, vin: 'VIN987654321', mileage: 3000 },
    { id: 3, brand: 'Ford', model: 'Mustang', year: 2022, color: 'Black', price: 45000, vin: 'VIN456123789', mileage: 15000 }
];

let contracts = [
    { id: 1, customerId: 1, carId: 1, employeeId: 1, contractDate: '2023-08-15', amount: 28000, status: 'Completed' },
    { id: 2, customerId: 2, carId: 2, employeeId: 2, contractDate: '2023-09-20', amount: 26000, status: 'Pending' },
    { id: 3, customerId: 3, carId: 3, employeeId: 1, contractDate: '2023-10-05', amount: 45000, status: 'Completed' }
];

// ====================================
// UTILITY FUNCTIONS
// ====================================

/**
 * Get the next available ID for a collection
 */
function getNextId(array) {
    return Math.max(...array.map(item => item.id), 0) + 1;
}

/**
 * Format date to YYYY-MM-DD format
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
}

/**
 * Format currency
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

/**
 * Get item by ID from array
 */
function getItemById(array, id) {
    return array.find(item => item.id === parseInt(id));
}

/**
 * Remove item by ID from array
 */
function removeItemById(array, id) {
    const index = array.findIndex(item => item.id === parseInt(id));
    if (index > -1) {
        array.splice(index, 1);
    }
}

/**
 * Update item in array
 */
function updateItem(array, id, updatedData) {
    const item = getItemById(array, id);
    if (item) {
        Object.assign(item, updatedData);
    }
}

// ====================================
// MOBILE MENU TOGGLE
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }

    // Update active nav link
    updateActiveNavLink();
});

/**
 * Update active navigation link based on current page
 */
function updateActiveNavLink() {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentPage.includes(href)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ====================================
// MODAL FUNCTIONS
// ====================================

/**
 * Open modal by ID
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close modal by ID
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

/**
 * Close modal when clicking outside the content area
 */
function setupModalCloseHandlers() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        const closeBtn = modal.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
    });
}

// ====================================
// TABLE RENDERING FUNCTIONS
// ====================================

/**
 * Render managers table
 */
function renderManagersTable() {
    const tbody = document.getElementById('managersTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    managers.forEach(manager => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${manager.id}</td>
            <td>${manager.firstName}</td>
            <td>${manager.lastName}</td>
            <td>${manager.hireDate}</td>
            <td>${formatCurrency(manager.salary)}</td>
            <td>${manager.department}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-secondary btn-small" onclick="editManager(${manager.id})">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteManager(${manager.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    if (managers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state"><p>No managers found. Click "Add Manager" to create one.</p></td></tr>';
    }
}

/**
 * Render manager phones table
 */
function renderManagerPhonesTable() {
    const tbody = document.getElementById('managerPhonesTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    managerPhones.forEach(phone => {
        const manager = getItemById(managers, phone.managerId);
        const managerName = manager ? `${manager.firstName} ${manager.lastName}` : 'Unknown';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${phone.id}</td>
            <td>${managerName}</td>
            <td>${phone.phoneNumber}</td>
            <td>${phone.phoneType}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-secondary btn-small" onclick="editManagerPhone(${phone.id})">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteManagerPhone(${phone.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    if (managerPhones.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><p>No phone numbers found.</p></td></tr>';
    }
}

/**
 * Render employees table
 */
function renderEmployeesTable() {
    const tbody = document.getElementById('employeesTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    employees.forEach(employee => {
        const manager = getItemById(managers, employee.managerId);
        const managerName = manager ? `${manager.firstName} ${manager.lastName}` : 'Unassigned';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.firstName}</td>
            <td>${employee.lastName}</td>
            <td>${employee.hireDate}</td>
            <td>${formatCurrency(employee.salary)}</td>
            <td>${employee.department}</td>
            <td>${managerName}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-secondary btn-small" onclick="editEmployee(${employee.id})">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteEmployee(${employee.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    if (employees.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="empty-state"><p>No employees found.</p></td></tr>';
    }
}

/**
 * Render employee phones table
 */
function renderEmployeePhonesTable() {
    const tbody = document.getElementById('employeePhonesTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    employeePhones.forEach(phone => {
        const employee = getItemById(employees, phone.employeeId);
        const employeeName = employee ? `${employee.firstName} ${employee.lastName}` : 'Unknown';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${phone.id}</td>
            <td>${employeeName}</td>
            <td>${phone.phoneNumber}</td>
            <td>${phone.phoneType}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-secondary btn-small" onclick="editEmployeePhone(${phone.id})">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteEmployeePhone(${phone.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    if (employeePhones.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><p>No phone numbers found.</p></td></tr>';
    }
}

/**
 * Render customers table
 */
function renderCustomersTable() {
    const tbody = document.getElementById('customersTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    customers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.firstName}</td>
            <td>${customer.lastName}</td>
            <td>${customer.email}</td>
            <td>${customer.city}</td>
            <td>${customer.registrationDate}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-secondary btn-small" onclick="editCustomer(${customer.id})">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteCustomer(${customer.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    if (customers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state"><p>No customers found.</p></td></tr>';
    }
}

/**
 * Render customer phones table
 */
function renderCustomerPhonesTable() {
    const tbody = document.getElementById('customerPhonesTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    customerPhones.forEach(phone => {
        const customer = getItemById(customers, phone.customerId);
        const customerName = customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${phone.id}</td>
            <td>${customerName}</td>
            <td>${phone.phoneNumber}</td>
            <td>${phone.phoneType}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-secondary btn-small" onclick="editCustomerPhone(${phone.id})">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteCustomerPhone(${phone.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    if (customerPhones.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><p>No phone numbers found.</p></td></tr>';
    }
}

/**
 * Render cars table
 */
function renderCarsTable() {
    const tbody = document.getElementById('carsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    cars.forEach(car => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${car.id}</td>
            <td>${car.brand}</td>
            <td>${car.model}</td>
            <td>${car.year}</td>
            <td>${car.color}</td>
            <td>${formatCurrency(car.price)}</td>
            <td>${car.vin}</td>
            <td>${car.mileage.toLocaleString()} km</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-secondary btn-small" onclick="editCar(${car.id})">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteCar(${car.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    if (cars.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="empty-state"><p>No cars found.</p></td></tr>';
    }
}

/**
 * Render contracts table
 */
function renderContractsTable() {
    const tbody = document.getElementById('contractsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    contracts.forEach(contract => {
        const customer = getItemById(customers, contract.customerId);
        const car = getItemById(cars, contract.carId);
        const employee = getItemById(employees, contract.employeeId);

        const customerName = customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown';
        const carName = car ? `${car.brand} ${car.model}` : 'Unknown';
        const employeeName = employee ? `${employee.firstName} ${employee.lastName}` : 'Unknown';
        const statusClass = contract.status === 'Completed' ? 'status-completed' : 'status-pending';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contract.id}</td>
            <td>${customerName}</td>
            <td>${carName}</td>
            <td>${employeeName}</td>
            <td>${contract.contractDate}</td>
            <td>${formatCurrency(contract.amount)}</td>
            <td><span class="${statusClass}">${contract.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-secondary btn-small" onclick="editContract(${contract.id})">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteContract(${contract.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    if (contracts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="empty-state"><p>No contracts found.</p></td></tr>';
    }
}

// ====================================
// MANAGER CRUD FUNCTIONS
// ====================================

/**
 * Add new manager
 */
function addManager() {
    const form = document.getElementById('managerForm');
    if (!form) return;

    const formData = new FormData(form);
    const newManager = {
        id: getNextId(managers),
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        hireDate: formData.get('hireDate'),
        salary: parseFloat(formData.get('salary')),
        department: formData.get('department')
    };

    managers.push(newManager);
    renderManagersTable();
    closeModal('managerModal');
    form.reset();
    showNotification('Manager added successfully!', 'success');
}

/**
 * Edit manager
 */
function editManager(id) {
    const manager = getItemById(managers, id);
    if (!manager) return;

    document.getElementById('managerFirstName').value = manager.firstName;
    document.getElementById('managerLastName').value = manager.lastName;
    document.getElementById('managerHireDate').value = manager.hireDate;
    document.getElementById('managerSalary').value = manager.salary;
    document.getElementById('managerDepartment').value = manager.department;

    const submitBtn = document.getElementById('managerSubmitBtn');
    submitBtn.textContent = 'Update Manager';
    submitBtn.onclick = () => saveManagerChanges(id);

    openModal('managerModal');
}

/**
 * Save manager changes
 */
function saveManagerChanges(id) {
    const form = document.getElementById('managerForm');
    const formData = new FormData(form);

    updateItem(managers, id, {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        hireDate: formData.get('hireDate'),
        salary: parseFloat(formData.get('salary')),
        department: formData.get('department')
    });

    renderManagersTable();
    closeModal('managerModal');
    form.reset();
    document.getElementById('managerSubmitBtn').textContent = 'Add Manager';
    document.getElementById('managerSubmitBtn').onclick = addManager;
    showNotification('Manager updated successfully!', 'success');
}

/**
 * Delete manager
 */
function deleteManager(id) {
    if (confirm('Are you sure you want to delete this manager?')) {
        removeItemById(managers, id);
        // Also remove associated phone numbers
        managerPhones = managerPhones.filter(phone => phone.managerId !== id);
        renderManagersTable();
        renderManagerPhonesTable();
        showNotification('Manager deleted successfully!', 'success');
    }
}

// ====================================
// MANAGER PHONE CRUD FUNCTIONS
// ====================================

/**
 * Add new manager phone
 */
function addManagerPhone() {
    const form = document.getElementById('managerPhoneForm');
    if (!form) return;

    const formData = new FormData(form);
    const newPhone = {
        id: getNextId(managerPhones),
        managerId: parseInt(formData.get('managerId')),
        phoneNumber: formData.get('phoneNumber'),
        phoneType: formData.get('phoneType')
    };

    managerPhones.push(newPhone);
    renderManagerPhonesTable();
    closeModal('managerPhoneModal');
    form.reset();
    showNotification('Phone number added successfully!', 'success');
}

/**
 * Edit manager phone
 */
function editManagerPhone(id) {
    const phone = getItemById(managerPhones, id);
    if (!phone) return;

    document.getElementById('managerPhoneManagerId').value = phone.managerId;
    document.getElementById('managerPhoneNumber').value = phone.phoneNumber;
    document.getElementById('managerPhoneType').value = phone.phoneType;

    const submitBtn = document.getElementById('managerPhoneSubmitBtn');
    submitBtn.textContent = 'Update Phone';
    submitBtn.onclick = () => saveManagerPhoneChanges(id);

    openModal('managerPhoneModal');
}

/**
 * Save manager phone changes
 */
function saveManagerPhoneChanges(id) {
    const form = document.getElementById('managerPhoneForm');
    const formData = new FormData(form);

    updateItem(managerPhones, id, {
        managerId: parseInt(formData.get('managerId')),
        phoneNumber: formData.get('phoneNumber'),
        phoneType: formData.get('phoneType')
    });

    renderManagerPhonesTable();
    closeModal('managerPhoneModal');
    form.reset();
    document.getElementById('managerPhoneSubmitBtn').textContent = 'Add Phone';
    document.getElementById('managerPhoneSubmitBtn').onclick = addManagerPhone;
    showNotification('Phone number updated successfully!', 'success');
}

/**
 * Delete manager phone
 */
function deleteManagerPhone(id) {
    if (confirm('Are you sure you want to delete this phone number?')) {
        removeItemById(managerPhones, id);
        renderManagerPhonesTable();
        showNotification('Phone number deleted successfully!', 'success');
    }
}

// ====================================
// EMPLOYEE CRUD FUNCTIONS
// ====================================

/**
 * Add new employee
 */
function addEmployee() {
    const form = document.getElementById('employeeForm');
    if (!form) return;

    const formData = new FormData(form);
    const newEmployee = {
        id: getNextId(employees),
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        hireDate: formData.get('hireDate'),
        salary: parseFloat(formData.get('salary')),
        department: formData.get('department'),
        managerId: parseInt(formData.get('managerId'))
    };

    employees.push(newEmployee);
    renderEmployeesTable();
    closeModal('employeeModal');
    form.reset();
    showNotification('Employee added successfully!', 'success');
}

/**
 * Edit employee
 */
function editEmployee(id) {
    const employee = getItemById(employees, id);
    if (!employee) return;

    document.getElementById('employeeFirstName').value = employee.firstName;
    document.getElementById('employeeLastName').value = employee.lastName;
    document.getElementById('employeeHireDate').value = employee.hireDate;
    document.getElementById('employeeSalary').value = employee.salary;
    document.getElementById('employeeDepartment').value = employee.department;
    document.getElementById('employeeManagerId').value = employee.managerId;

    const submitBtn = document.getElementById('employeeSubmitBtn');
    submitBtn.textContent = 'Update Employee';
    submitBtn.onclick = () => saveEmployeeChanges(id);

    openModal('employeeModal');
}

/**
 * Save employee changes
 */
function saveEmployeeChanges(id) {
    const form = document.getElementById('employeeForm');
    const formData = new FormData(form);

    updateItem(employees, id, {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        hireDate: formData.get('hireDate'),
        salary: parseFloat(formData.get('salary')),
        department: formData.get('department'),
        managerId: parseInt(formData.get('managerId'))
    });

    renderEmployeesTable();
    closeModal('employeeModal');
    form.reset();
    document.getElementById('employeeSubmitBtn').textContent = 'Add Employee';
    document.getElementById('employeeSubmitBtn').onclick = addEmployee;
    showNotification('Employee updated successfully!', 'success');
}

/**
 * Delete employee
 */
function deleteEmployee(id) {
    if (confirm('Are you sure you want to delete this employee?')) {
        removeItemById(employees, id);
        // Also remove associated phone numbers and contracts
        employeePhones = employeePhones.filter(phone => phone.employeeId !== id);
        contracts = contracts.filter(contract => contract.employeeId !== id);
        renderEmployeesTable();
        renderEmployeePhonesTable();
        renderContractsTable();
        showNotification('Employee deleted successfully!', 'success');
    }
}

// ====================================
// EMPLOYEE PHONE CRUD FUNCTIONS
// ====================================

/**
 * Add new employee phone
 */
function addEmployeePhone() {
    const form = document.getElementById('employeePhoneForm');
    if (!form) return;

    const formData = new FormData(form);
    const newPhone = {
        id: getNextId(employeePhones),
        employeeId: parseInt(formData.get('employeeId')),
        phoneNumber: formData.get('phoneNumber'),
        phoneType: formData.get('phoneType')
    };

    employeePhones.push(newPhone);
    renderEmployeePhonesTable();
    closeModal('employeePhoneModal');
    form.reset();
    showNotification('Phone number added successfully!', 'success');
}

/**
 * Edit employee phone
 */
function editEmployeePhone(id) {
    const phone = getItemById(employeePhones, id);
    if (!phone) return;

    document.getElementById('employeePhoneEmployeeId').value = phone.employeeId;
    document.getElementById('employeePhoneNumber').value = phone.phoneNumber;
    document.getElementById('employeePhoneType').value = phone.phoneType;

    const submitBtn = document.getElementById('employeePhoneSubmitBtn');
    submitBtn.textContent = 'Update Phone';
    submitBtn.onclick = () => saveEmployeePhoneChanges(id);

    openModal('employeePhoneModal');
}

/**
 * Save employee phone changes
 */
function saveEmployeePhoneChanges(id) {
    const form = document.getElementById('employeePhoneForm');
    const formData = new FormData(form);

    updateItem(employeePhones, id, {
        employeeId: parseInt(formData.get('employeeId')),
        phoneNumber: formData.get('phoneNumber'),
        phoneType: formData.get('phoneType')
    });

    renderEmployeePhonesTable();
    closeModal('employeePhoneModal');
    form.reset();
    document.getElementById('employeePhoneSubmitBtn').textContent = 'Add Phone';
    document.getElementById('employeePhoneSubmitBtn').onclick = addEmployeePhone;
    showNotification('Phone number updated successfully!', 'success');
}

/**
 * Delete employee phone
 */
function deleteEmployeePhone(id) {
    if (confirm('Are you sure you want to delete this phone number?')) {
        removeItemById(employeePhones, id);
        renderEmployeePhonesTable();
        showNotification('Phone number deleted successfully!', 'success');
    }
}

// ====================================
// CUSTOMER CRUD FUNCTIONS
// ====================================

/**
 * Add new customer
 */
function addCustomer() {
    const form = document.getElementById('customerForm');
    if (!form) return;

    const formData = new FormData(form);
    const newCustomer = {
        id: getNextId(customers),
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        city: formData.get('city'),
        registrationDate: formData.get('registrationDate')
    };

    customers.push(newCustomer);
    renderCustomersTable();
    closeModal('customerModal');
    form.reset();
    showNotification('Customer added successfully!', 'success');
}

/**
 * Edit customer
 */
function editCustomer(id) {
    const customer = getItemById(customers, id);
    if (!customer) return;

    document.getElementById('customerFirstName').value = customer.firstName;
    document.getElementById('customerLastName').value = customer.lastName;
    document.getElementById('customerEmail').value = customer.email;
    document.getElementById('customerCity').value = customer.city;
    document.getElementById('customerRegistrationDate').value = customer.registrationDate;

    const submitBtn = document.getElementById('customerSubmitBtn');
    submitBtn.textContent = 'Update Customer';
    submitBtn.onclick = () => saveCustomerChanges(id);

    openModal('customerModal');
}

/**
 * Save customer changes
 */
function saveCustomerChanges(id) {
    const form = document.getElementById('customerForm');
    const formData = new FormData(form);

    updateItem(customers, id, {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        city: formData.get('city'),
        registrationDate: formData.get('registrationDate')
    });

    renderCustomersTable();
    closeModal('customerModal');
    form.reset();
    document.getElementById('customerSubmitBtn').textContent = 'Add Customer';
    document.getElementById('customerSubmitBtn').onclick = addCustomer;
    showNotification('Customer updated successfully!', 'success');
}

/**
 * Delete customer
 */
function deleteCustomer(id) {
    if (confirm('Are you sure you want to delete this customer?')) {
        removeItemById(customers, id);
        // Also remove associated phone numbers and contracts
        customerPhones = customerPhones.filter(phone => phone.customerId !== id);
        contracts = contracts.filter(contract => contract.customerId !== id);
        renderCustomersTable();
        renderCustomerPhonesTable();
        renderContractsTable();
        showNotification('Customer deleted successfully!', 'success');
    }
}

// ====================================
// CUSTOMER PHONE CRUD FUNCTIONS
// ====================================

/**
 * Add new customer phone
 */
function addCustomerPhone() {
    const form = document.getElementById('customerPhoneForm');
    if (!form) return;

    const formData = new FormData(form);
    const newPhone = {
        id: getNextId(customerPhones),
        customerId: parseInt(formData.get('customerId')),
        phoneNumber: formData.get('phoneNumber'),
        phoneType: formData.get('phoneType')
    };

    customerPhones.push(newPhone);
    renderCustomerPhonesTable();
    closeModal('customerPhoneModal');
    form.reset();
    showNotification('Phone number added successfully!', 'success');
}

/**
 * Edit customer phone
 */
function editCustomerPhone(id) {
    const phone = getItemById(customerPhones, id);
    if (!phone) return;

    document.getElementById('customerPhoneCustomerId').value = phone.customerId;
    document.getElementById('customerPhoneNumber').value = phone.phoneNumber;
    document.getElementById('customerPhoneType').value = phone.phoneType;

    const submitBtn = document.getElementById('customerPhoneSubmitBtn');
    submitBtn.textContent = 'Update Phone';
    submitBtn.onclick = () => saveCustomerPhoneChanges(id);

    openModal('customerPhoneModal');
}

/**
 * Save customer phone changes
 */
function saveCustomerPhoneChanges(id) {
    const form = document.getElementById('customerPhoneForm');
    const formData = new FormData(form);

    updateItem(customerPhones, id, {
        customerId: parseInt(formData.get('customerId')),
        phoneNumber: formData.get('phoneNumber'),
        phoneType: formData.get('phoneType')
    });

    renderCustomerPhonesTable();
    closeModal('customerPhoneModal');
    form.reset();
    document.getElementById('customerPhoneSubmitBtn').textContent = 'Add Phone';
    document.getElementById('customerPhoneSubmitBtn').onclick = addCustomerPhone;
    showNotification('Phone number updated successfully!', 'success');
}

/**
 * Delete customer phone
 */
function deleteCustomerPhone(id) {
    if (confirm('Are you sure you want to delete this phone number?')) {
        removeItemById(customerPhones, id);
        renderCustomerPhonesTable();
        showNotification('Phone number deleted successfully!', 'success');
    }
}

// ====================================
// CAR CRUD FUNCTIONS
// ====================================

/**
 * Add new car
 */
function addCar() {
    const form = document.getElementById('carForm');
    if (!form) return;

    const formData = new FormData(form);
    const newCar = {
        id: getNextId(cars),
        brand: formData.get('brand'),
        model: formData.get('model'),
        year: parseInt(formData.get('year')),
        color: formData.get('color'),
        price: parseFloat(formData.get('price')),
        vin: formData.get('vin'),
        mileage: parseInt(formData.get('mileage'))
    };

    cars.push(newCar);
    renderCarsTable();
    closeModal('carModal');
    form.reset();
    showNotification('Car added successfully!', 'success');
}

/**
 * Edit car
 */
function editCar(id) {
    const car = getItemById(cars, id);
    if (!car) return;

    document.getElementById('carBrand').value = car.brand;
    document.getElementById('carModel').value = car.model;
    document.getElementById('carYear').value = car.year;
    document.getElementById('carColor').value = car.color;
    document.getElementById('carPrice').value = car.price;
    document.getElementById('carVin').value = car.vin;
    document.getElementById('carMileage').value = car.mileage;

    const submitBtn = document.getElementById('carSubmitBtn');
    submitBtn.textContent = 'Update Car';
    submitBtn.onclick = () => saveCarChanges(id);

    openModal('carModal');
}

/**
 * Save car changes
 */
function saveCarChanges(id) {
    const form = document.getElementById('carForm');
    const formData = new FormData(form);

    updateItem(cars, id, {
        brand: formData.get('brand'),
        model: formData.get('model'),
        year: parseInt(formData.get('year')),
        color: formData.get('color'),
        price: parseFloat(formData.get('price')),
        vin: formData.get('vin'),
        mileage: parseInt(formData.get('mileage'))
    });

    renderCarsTable();
    closeModal('carModal');
    form.reset();
    document.getElementById('carSubmitBtn').textContent = 'Add Car';
    document.getElementById('carSubmitBtn').onclick = addCar;
    showNotification('Car updated successfully!', 'success');
}

/**
 * Delete car
 */
function deleteCar(id) {
    if (confirm('Are you sure you want to delete this car?')) {
        removeItemById(cars, id);
        // Also remove associated contracts
        contracts = contracts.filter(contract => contract.carId !== id);
        renderCarsTable();
        renderContractsTable();
        showNotification('Car deleted successfully!', 'success');
    }
}

// ====================================
// CONTRACT CRUD FUNCTIONS
// ====================================

/**
 * Add new contract
 */
function addContract() {
    const form = document.getElementById('contractForm');
    if (!form) return;

    const formData = new FormData(form);
    const newContract = {
        id: getNextId(contracts),
        customerId: parseInt(formData.get('customerId')),
        carId: parseInt(formData.get('carId')),
        employeeId: parseInt(formData.get('employeeId')),
        contractDate: formData.get('contractDate'),
        amount: parseFloat(formData.get('amount')),
        status: formData.get('status')
    };

    contracts.push(newContract);
    renderContractsTable();
    closeModal('contractModal');
    form.reset();
    showNotification('Contract added successfully!', 'success');
}

/**
 * Edit contract
 */
function editContract(id) {
    const contract = getItemById(contracts, id);
    if (!contract) return;

    document.getElementById('contractCustomerId').value = contract.customerId;
    document.getElementById('contractCarId').value = contract.carId;
    document.getElementById('contractEmployeeId').value = contract.employeeId;
    document.getElementById('contractDate').value = contract.contractDate;
    document.getElementById('contractAmount').value = contract.amount;
    document.getElementById('contractStatus').value = contract.status;

    const submitBtn = document.getElementById('contractSubmitBtn');
    submitBtn.textContent = 'Update Contract';
    submitBtn.onclick = () => saveContractChanges(id);

    openModal('contractModal');
}

/**
 * Save contract changes
 */
function saveContractChanges(id) {
    const form = document.getElementById('contractForm');
    const formData = new FormData(form);

    updateItem(contracts, id, {
        customerId: parseInt(formData.get('customerId')),
        carId: parseInt(formData.get('carId')),
        employeeId: parseInt(formData.get('employeeId')),
        contractDate: formData.get('contractDate'),
        amount: parseFloat(formData.get('amount')),
        status: formData.get('status')
    });

    renderContractsTable();
    closeModal('contractModal');
    form.reset();
    document.getElementById('contractSubmitBtn').textContent = 'Add Contract';
    document.getElementById('contractSubmitBtn').onclick = addContract;
    showNotification('Contract updated successfully!', 'success');
}

/**
 * Delete contract
 */
function deleteContract(id) {
    if (confirm('Are you sure you want to delete this contract?')) {
        removeItemById(contracts, id);
        renderContractsTable();
        showNotification('Contract deleted successfully!', 'success');
    }
}

// ====================================
// NOTIFICATION SYSTEM
// ====================================

/**
 * Show notification message
 */
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styling
    const style = document.createElement('style');
    if (!document.getElementById('notificationStyles')) {
        style.id = 'notificationStyles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 16px 24px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 2000;
                animation: slideInRight 0.3s ease;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }

            .notification-success {
                background-color: #10b981;
            }

            .notification-error {
                background-color: #ef4444;
            }

            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }

            @media (max-width: 480px) {
                .notification {
                    top: 10px;
                    right: 10px;
                    left: 10px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ====================================
// INITIALIZATION
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    // Setup modal close handlers
    setupModalCloseHandlers();

    // Ensure original data arrays exist (restore original behavior)
    let managers = managers || [];
    let managerPhones = managerPhones || [];
    let employees = employees || [];
    let customers = customers || [];
    let cars = cars || [];
    let contracts = contracts || [];

    // Load data and render all tables on page load
    renderManagersTable();
    renderManagerPhonesTable();
    renderEmployeesTable();
    renderEmployeePhonesTable();
    renderCustomersTable();
    renderCustomerPhonesTable();
    renderCarsTable();
    renderContractsTable();
});
