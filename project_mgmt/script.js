
async function fetchdata() {

    await fetch("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects")
        .then(res => res.json())
        .then(data => renderProjects(data))
        .catch(err => console.log("Error:", err))
        .finally(() => console.log("API called"));

}

function renderProjects(projects) {

    document.querySelector("#projectlist").innerHTML =
        projects.map((proj, i) => `
        
        <tr>
            <td>${i + 1}</td>
            <td>${proj.title}</td>
            <td>${proj.department}</td>
            <td>${proj.startDate}</td>
            <td>${proj.endDate}</td>
            <td>${proj.priority}</td>
            <td>${proj.status}</td>
        </tr>

        `).join('');

}

window.addEventListener('DOMContentLoaded', () => {
    fetchdata();
});
