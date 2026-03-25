// Initialize Bootstrap Tooltips and Popovers
document.addEventListener('DOMContentLoaded', function () {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl)
    });
});

// Bootstrap Form Validation via JS
(function () {
    'use strict'
    var forms = document.querySelectorAll('.needs-validation')
    Array.prototype.slice.call(forms)
        .forEach(function (form) {
            form.addEventListener('submit', function (event) {
                if (!form.checkValidity()) {
                    event.preventDefault()
                    event.stopPropagation()
                } else {
                    event.preventDefault() // prevent real submit
                    alert('Form submitted successfully!');
                }
                form.classList.add('was-validated')
            }, false)
        })
})();

// Function to handle showing Project Details Modal
function showProjectDetails(title, description) {
    document.getElementById('projectModalLabel').innerText = title;
    document.getElementById('projectModalBody').innerText = description;
    var myModal = new bootstrap.Modal(document.getElementById('projectModal'));
    myModal.show();
}

// jQuery Integration
$(document).ready(function() {
    // Handling Hover events
    $("#magic-text").hover(
        function() {
            $(this).css("color", "#0dcaf0").css("font-weight", "bold");
        },
        function() {
            $(this).css("color", "").css("font-weight", "normal");
        }
    );

    // Click event to show/hide elements
    $("#toggle-btn").click(function() {
        $("#magic-text").fadeToggle("fast", function() {
            if ($("#magic-text").is(":visible")) {
                $("#toggle-btn").html('<i class="fas fa-eye-slash"></i> Toggle Text');
            } else {
                $("#toggle-btn").html('<i class="fas fa-eye"></i> Show Text');
            }
        });
    });

    // Trigger modal dynamically via jQuery
    $("#trigger-modal-btn").click(function() {
        // Create dynamic modal content
        $("#projectModalLabel").text("Triggered by jQuery");
        $("#projectModalBody").html("<p>This modal was opened using <strong>jQuery</strong> to interact with the Bootstrap Modal component.</p>");
        $("#projectModal").modal("show");
    });
});
