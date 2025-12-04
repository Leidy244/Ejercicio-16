document.addEventListener('DOMContentLoaded', function() {
    // Referencias a elementos del DOM
    const dropdownHeader = document.getElementById('dropdownHeader');
    const dropdownList = document.getElementById('dropdownList');
    const dropdownArrow = document.getElementById('dropdownArrow');
    const selectedText = document.getElementById('selectedText');
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    const status = document.getElementById('status');
    const reiniciarBtn = document.getElementById('reiniciarBtn');
    
    // Variables de estado
    let isOpen = false;
    let selectedValue = null;
    
    // Función para abrir/cerrar el desplegable
    function toggleDropdown() {
        isOpen = !isOpen;
        
        if (isOpen) {
            openDropdown();
        } else {
            closeDropdown();
        }
    }
    
    // Función para abrir el desplegable
    function openDropdown() {
        dropdownList.classList.add('open');
        dropdownHeader.classList.add('open');
        dropdownArrow.classList.add('open');
        updateStatus();
    }
    
    // Función para cerrar el desplegable
    function closeDropdown() {
        dropdownList.classList.remove('open');
        dropdownHeader.classList.remove('open');
        dropdownArrow.classList.remove('open');
        updateStatus();
    }
    
    // Función para seleccionar un elemento
    function selectItem(item) {
        // Remover selección anterior
        dropdownItems.forEach(dropdownItem => {
            dropdownItem.classList.remove('selected');
        });
        
        // Aplicar selección actual
        item.classList.add('selected');
        
        // Actualizar texto seleccionado
        selectedText.textContent = item.querySelector('span').textContent;
        selectedValue = item.getAttribute('data-value');
        
        // Cerrar el desplegable
        closeDropdown();
        
        // Efecto visual de actualización
        status.classList.add('updated');
        setTimeout(() => {
            status.classList.remove('updated');
        }, 1500);
    }
    
    // Función para reiniciar la selección
    function reiniciarSeleccion() {
        selectedValue = null;
        selectedText.textContent = 'Selecciona un elemento';
        
        // Remover selección de todos los elementos
        dropdownItems.forEach(item => {
            item.classList.remove('selected');
        });
        
        // Cerrar desplegable si está abierto
        closeDropdown();
        
        // Efecto visual
        status.classList.add('updated');
        setTimeout(() => {
            status.classList.remove('updated');
        }, 1000);
    }
    
    // Función para actualizar el estado
    function updateStatus() {
        if (isOpen) {
            if (selectedValue) {
                status.innerHTML = `<i class="bi bi-info-circle"></i> Estado actual: <strong>Abierto - "${selectedText.textContent}" seleccionado</strong>`;
            } else {
                status.innerHTML = `<i class="bi bi-info-circle"></i> Estado actual: <strong>Abierto - Explorando opciones</strong>`;
            }
        } else {
            if (selectedValue) {
                status.innerHTML = `<i class="bi bi-info-circle"></i> Estado actual: <strong>Cerrado - "${selectedText.textContent}" seleccionado</strong>`;
            } else {
                status.innerHTML = `<i class="bi bi-info-circle"></i> Estado actual: <strong>Cerrado - Listo para seleccionar</strong>`;
            }
        }
    }
    
    // Event listeners
    dropdownHeader.addEventListener('click', toggleDropdown);
    
    dropdownItems.forEach(item => {
        item.addEventListener('click', function() {
            selectItem(this);
        });
    });
    
    reiniciarBtn.addEventListener('click', reiniciarSeleccion);
    
    // Cerrar desplegable al hacer clic fuera de él
    document.addEventListener('click', function(event) {
        if (!dropdownHeader.contains(event.target) && !dropdownList.contains(event.target)) {
            closeDropdown();
        }
    });

    // Navegación con teclado escape para cerrar el desplegable
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && isOpen) {
            closeDropdown();
        }
    });
});