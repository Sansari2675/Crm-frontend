
        // Global variables
        let currentUser = null;
        let customers = [];
        let currentCustomer = null;

        // Initialize the app
        document.addEventListener('DOMContentLoaded', function() {
            checkAuthState();
            loadDashboardData();
            setupEventListeners();
        });

        // Navigation
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update page title
            document.title = `CRM System - ${pageId.charAt(0).toUpperCase() + pageId.slice(1)}`;
        }

        // Authentication state management
        function checkAuthState() {
            const token = localStorage.getItem('authToken');
            if (token) {
                currentUser = JSON.parse(localStorage.getItem('currentUser'));
                showAuthenticatedNav();
            } else {
                showGuestNav();
            }
        }

        function showAuthenticatedNav() {
            document.getElementById('nav-login').classList.add('hidden');
            document.getElementById('nav-register').classList.add('hidden');
            document.getElementById('nav-dashboard').classList.remove('hidden');
            document.getElementById('nav-customers').classList.remove('hidden');
            document.getElementById('nav-add-customer').classList.remove('hidden');
            document.getElementById('nav-logout').classList.add('hidden');
        }

        function showGuestNav() {
            document.getElementById('nav-login').classList.remove('hidden');
            document.getElementById('nav-register').classList.remove('hidden');
            document.getElementById('nav-dashboard').classList.add('hidden');
            document.getElementById('nav-customers').classList.add('hidden');
            document.getElementById('nav-add-customer').classList.add('hidden');
            document.getElementById('nav-logout').classList.remove('hidden');
        }

        // Setup event listeners
        function setupEventListeners() {
            // Login form
            document.getElementById('loginForm').addEventListener('submit', handleLogin);
            
            // Register form
            document.getElementById('registerForm').addEventListener('submit', handleRegister);
            
            // Add customer form
            document.getElementById('addCustomerForm').addEventListener('submit', handleAddCustomer);
            
            // Edit customer form
            document.getElementById('editCustomerForm').addEventListener('submit', handleEditCustomer);
            
            // Add interaction form
            document.getElementById('addInteractionForm').addEventListener('submit', handleAddInteraction);
            
            // Search functionality
            document.getElementById('searchCustomers').addEventListener('input', handleSearch);
            
            // Filter functionality
            document.getElementById('filterStatus').addEventListener('change', handleFilter);
        }

        // Authentication handlers
        async function handleLogin(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Show loading spinner
            document.getElementById('loginSpinner').classList.remove('hidden');
            
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Mock successful login
                if (email === 'admin@example.com' && password === 'password123') {
                    const user = {
                        id: '1',
                        name: 'Admin User',
                        email: email,
                        role: 'admin'
                    };
                    
                    localStorage.setItem('authToken', 'mock-jwt-token');
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    currentUser = user;
                    
                    showAuthenticatedNav();
                    showPage('dashboard');
                    showNotification('Login successful!', 'success');
                } else {
                    throw new Error('Invalid credentials');
                }
            } catch (error) {
                showNotification(error.message, 'error');
            } finally {
                document.getElementById('loginSpinner').classList.add('hidden');
            }
        }

        async function handleRegister(e) {
            e.preventDefault();
            
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Validate passwords match
            if (password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            // Show loading spinner
            document.getElementById('registerSpinner').classList.remove('hidden');
            
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Mock successful registration
                const user = {
                    id: Math.random().toString(36).substr(2, 9),
                    name: name,
                    email: email,
                    role: 'user'
                };
                
                localStorage.setItem('authToken', 'mock-jwt-token');
                localStorage.setItem('currentUser', JSON.stringify(user));
                currentUser = user;
                
                showAuthenticatedNav();
                showPage('dashboard');
                showNotification('Registration successful!', 'success');
            } catch (error) {
                showNotification(error.message, 'error');
            } finally {
                document.getElementById('registerSpinner').classList.add('hidden');
            }
        }

        function logout() {
            localStorage.removeItem('authToken');
            localStorage.removeItem('currentUser');
            currentUser = null;
            showGuestNav();
            showPage('home');
            showNotification('Logged out successfully', 'success');
        }

        // Customer management
        async function handleAddCustomer(e) {
            e.preventDefault();
            
            const customerData = {
                name: document.getElementById('customerName').value,
                email: document.getElementById('customerEmail').value,
                phone: document.getElementById('customerPhone').value,
                company: document.getElementById('customerCompany').value,
                status: document.getElementById('customerStatus').value,
                notes: document.getElementById('customerNotes').value,
                id: Math.random().toString(36).substr(2, 9),
                createdAt: new Date().toISOString()
            };
            
            document.getElementById('addCustomerSpinner').classList.remove('hidden');
            
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Add to customers array
                customers.push(customerData);
                
                // Clear form
                document.getElementById('addCustomerForm').reset();
                
                // Update customers table
                updateCustomersTable();
                
                showNotification('Customer added successfully!', 'success');
                showPage('customers');
            } catch (error) {
                showNotification(error.message, 'error');
            } finally {
                document.getElementById('addCustomerSpinner').classList.add('hidden');
            }
        }

        async function handleEditCustomer(e) {
            e.preventDefault();
            
            if (!currentCustomer) return;
            
            const updatedData = {
                name: document.getElementById('editCustomerName').value,
                email: document.getElementById('editCustomerEmail').value,
                phone: document.getElementById('editCustomerPhone').value,
                company: document.getElementById('editCustomerCompany').value,
                status: document.getElementById('editCustomerStatus').value,
                updatedAt: new Date().toISOString()
            };
            
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 500));
                
                // Update customer in array
                const index = customers.findIndex(c => c.id === currentCustomer.id);
                if (index !== -1) {
                    customers[index] = { ...customers[index], ...updatedData };
                    currentCustomer = customers[index];
                }
                
                updateCustomersTable();
                showNotification('Customer updated successfully!', 'success');
            } catch (error) {
                showNotification(error.message, 'error');
            }
        }

        async function handleAddInteraction(e) {
            e.preventDefault();
            
            if (!currentCustomer) return;
            
            const interactionData = {
                type: document.getElementById('interactionType').value,
                content: document.getElementById('interactionContent').value,
                date: new Date().toISOString(),
                id: Math.random().toString(36).substr(2, 9)
            };
            
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 500));
                
                // Add interaction to customer
                if (!currentCustomer.interactions) {
                    currentCustomer.interactions = [];
                }
                currentCustomer.interactions.unshift(interactionData);
                
                // Update customer in array
                const index = customers.findIndex(c => c.id === currentCustomer.id);
                if (index !== -1) {
                    customers[index] = currentCustomer;
                }
                
                // Clear form
                document.getElementById('addInteractionForm').reset();
                
                // Update interaction history
                updateInteractionHistory();
                
                showNotification('Interaction added successfully!', 'success');
            } catch (error) {
                showNotification(error.message, 'error');
            }
        }

        // Customer operations
        function viewCustomer(customerId) {
            const customer = customers.find(c => c.id === customerId);
            if (!customer) return;
            
            currentCustomer = customer;
            
            // Populate edit form
            document.getElementById('editCustomerName').value = customer.name;
            document.getElementById('editCustomerEmail').value = customer.email;
            document.getElementById('editCustomerPhone').value = customer.phone;
            document.getElementById('editCustomerCompany').value = customer.company || '';
            document.getElementById('editCustomerStatus').value = customer.status;
            
            // Update profile name
            document.getElementById('customerProfileName').textContent = customer.name;
            
            // Update interaction history
            updateInteractionHistory();
            
            showPage('customer-profile');
        }

        function deleteCustomer(customerId) {
            if (confirm('Are you sure you want to delete this customer?')) {
                customers = customers.filter(c => c.id !== customerId);
                updateCustomersTable();
                showNotification('Customer deleted successfully!', 'success');
            }
        }

        // Search and filter
        function handleSearch(e) {
            const searchTerm = e.target.value.toLowerCase();
            filterCustomers(searchTerm, document.getElementById('filterStatus').value);
        }

        function handleFilter(e) {
            const statusFilter = e.target.value;
            const searchTerm = document.getElementById('searchCustomers').value.toLowerCase();
            filterCustomers(searchTerm, statusFilter);
        }

        function filterCustomers(searchTerm, statusFilter) {
            let filteredCustomers = customers;
            
            if (searchTerm) {
                filteredCustomers = filteredCustomers.filter(customer =>
                    customer.name.toLowerCase().includes(searchTerm) ||
                    customer.email.toLowerCase().includes(searchTerm) ||
                    (customer.company && customer.company.toLowerCase().includes(searchTerm))
                );
            }
            
            if (statusFilter) {
                filteredCustomers = filteredCustomers.filter(customer =>
                    customer.status === statusFilter
                );
            }
            
            updateCustomersTable(filteredCustomers);
        }

        // Update UI functions
        function updateCustomersTable(customersToShow = customers) {
            const tbody = document.getElementById('customersTable');
            tbody.innerHTML = '';
            
            customersToShow.forEach(customer => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${customer.name}</td>
                    <td>${customer.email}</td>
                    <td>${customer.phone}</td>
                    <td>${customer.company || 'N/A'}</td>
                    <td><span class="status-badge status-${customer.status.toLowerCase().replace(' ', '-')}">${customer.status}</span></td>
                    <td>
                        <button class="btn btn-primary" onclick="viewCustomer('${customer.id}')">View</button>
                        <button class="btn btn-danger" onclick="deleteCustomer('${customer.id}')">Delete</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        }

        function updateInteractionHistory() {
            const tbody = document.getElementById('interactionHistory');
            tbody.innerHTML = '';
            
            if (currentCustomer && currentCustomer.interactions) {
                currentCustomer.interactions.forEach(interaction => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td><span class="status-badge status-${interaction.type.toLowerCase()}">${interaction.type}</span></td>
                        <td>${interaction.content}</td>
                        <td>${new Date(interaction.date).toLocaleString()}</td>
                    `;
                    tbody.appendChild(row);
                });
            }
        }

        function loadDashboardData() {
            // Simulate loading dashboard data
            setTimeout(() => {
                document.getElementById('totalCustomers').textContent = customers.length;
                document.getElementById('newLeads').textContent = customers.filter(c => c.status === 'New Lead').length;
                document.getElementById('conversions').textContent = customers.filter(c => c.status === 'Converted').length;
                document.getElementById('monthlyGrowth').textContent = '12%';
            }, 500);
        }

        // Admin functions
        function exportData(format) {
            showNotification(`Exporting data in ${format.toUpperCase()} format...`, 'info');
            
            // Simulate export process
            setTimeout(() => {
                showNotification(`Data exported successfully in ${format.toUpperCase()} format!`, 'success');
            }, 2000);
        }

        function showSystemSettings() {
            showNotification('System settings panel opened', 'info');
        }

        function clearCache() {
            if (confirm('Are you sure you want to clear the cache?')) {
                showNotification('Cache cleared successfully!', 'success');
            }
        }

        // Modal functions
        function closeModal() {
            document.getElementById('customerModal').style.display = 'none';
        }

        // Notification system
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                color: white;
                z-index: 1000;
                animation: slideIn 0.3s ease-out;
            `;
            
            // Set background color based on type
            const colors = {
                success: '#27ae60',
                error: '#e74c3c',
                warning: '#f39c12',
                info: '#3498db'
            };
            
            notification.style.backgroundColor = colors[type] || colors.info;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        // Initialize sample data
        function initializeSampleData() {
            customers = [
                {
                    id: '1',
                    name: 'John Doe',
                    email: 'john.doe@example.com',
                    phone: '+1-555-0123',
                    company: 'ABC Corp',
                    status: 'New Lead',
                    notes: 'Interested in our premium package',
                    createdAt: new Date().toISOString(),
                    interactions: [
                        {
                            id: '1',
                            type: 'Call',
                            content: 'Initial contact made, customer interested in product demo',
                            date: new Date().toISOString()
                        }
                    ]
                },
                {
                    id: '2',
                    name: 'Jane Smith',
                    email: 'jane.smith@example.com',
                    phone: '+1-555-0124',
                    company: 'XYZ Ltd',
                    status: 'Contacted',
                    notes: 'Requested pricing information',
                    createdAt: new Date().toISOString(),
                    interactions: [
                        {
                            id: '2',
                            type: 'Email',
                            content: 'Sent product brochure and pricing information',
                            date: new Date().toISOString()
                        }
                    ]
                }
            ];
            
            updateCustomersTable();
            loadDashboardData();
        }

        // Initialize sample data when page loads
        initializeSampleData();

        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('customerModal');
            if (event.target === modal) {
                closeModal();
            }
        }

        // Add CSS animation for notifications
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
