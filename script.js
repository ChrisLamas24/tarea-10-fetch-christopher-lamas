// Función para obtener usuarios usando fetch con API key
const getUsers = async () => {
    const response = await fetch('https://reqres.in/api/users', {
        headers: {
            "x-api-key": "reqres-free-v1"
        }
    });

    const { data } = await response.json();
    return data;
};

// Función para mostrar los usuarios en la página
function displayUsers(users) {
    const usersContainer = document.getElementById('users-container');
    const loadingElement = document.getElementById('loading');
    
    // Ocultar loading
    loadingElement.style.display = 'none';
    
    // Crear tarjetas para cada usuario
    let html = '';
    users.forEach(user => {
        html += `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card user-card h-100 shadow-sm">
                    <img src="${user.avatar}" 
                         class="card-img-top" 
                         alt="${user.first_name} ${user.last_name}">
                    <div class="card-body">
                        <h5 class="card-title">${user.first_name} ${user.last_name}</h5>
                        <p class="card-text"><strong>ID:</strong> ${user.id}</p>
                        <p class="card-text"><strong>Email:</strong> ${user.email}</p>
                    </div>
                </div>
            </div>
        `;
    });
    
    usersContainer.innerHTML = html;
}

// Manejar errores
function displayError(error) {
    const loadingElement = document.getElementById('loading');
    const usersContainer = document.getElementById('users-container');
    
    loadingElement.style.display = 'none';
    usersContainer.innerHTML = `
        <div class="col-12">
            <div class="alert alert-danger">
                Error al cargar los usuarios: ${error.message}
            </div>
        </div>
    `;
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Usar la función getUsers con la API key
    getUsers().then(users => {
        console.log('Usuarios cargados:', users);
        displayUsers(users);
    }).catch(error => {
        console.error('Error:', error);
        displayError(error);
    });
});