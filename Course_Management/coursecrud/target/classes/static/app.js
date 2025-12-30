const API_URL = "http://localhost:8080/api/courses";

function loadCourses() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("courseTable");
            table.innerHTML = "";

            data.forEach(course => {
                table.innerHTML += `
                    <tr>
                        <td>${course.id}</td>
                        <td>${course.title}</td>
                        <td>${course.description}</td>
                        <td>${course.duration}</td>
                        <td>${course.price}</td>
                        <td>${course.instructor}</td>  <!-- ADD THIS -->
                        <td>
                            <button class="delete-btn" onclick="deleteCourse(${course.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        })
        .catch(error => {
            console.error("Error loading courses:", error);
            alert("Failed to load courses. Check console for details.");
        });
}

function addCourse() {
    const course = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        duration: document.getElementById("duration").value,
        price: document.getElementById("price").value,
        instructor: document.getElementById("instructor").value  // ADD THIS
    };

    // Validation
    if (!course.title || !course.description || !course.duration || !course.price || !course.instructor) {
        alert("Please fill all fields!");
        return;
    }

    console.log("Sending data:", course);  // Debug log

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(course)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(() => {
        loadCourses();
        // Clear all input fields
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
        document.getElementById("duration").value = "";
        document.getElementById("price").value = "";
        document.getElementById("instructor").value = "";
        alert("Course added successfully!");
    })
    .catch(error => {
        console.error("Error adding course:", error);
        alert("Failed to add course. Check console for details.");
    });
}

function deleteCourse(id) {
    if (!confirm("Are you sure you want to delete this course?")) {
        return;
    }

    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to delete');
        }
        loadCourses();
        alert("Course deleted successfully!");
    })
    .catch(error => {
        console.error("Error deleting course:", error);
        alert("Failed to delete course.");
    });
}

// Load courses when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadCourses();
});