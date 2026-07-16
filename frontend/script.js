async function searchStudent() {

    const id = document.getElementById("studentId").value;

    const result = document.getElementById("result");

    if (id === "") {

        result.innerHTML = "<h3>Please enter Student ID</h3>";
        return;

    }

    try {

        const response = await fetch(
            `http://localhost:3001/students/${id}`
        );

        if (!response.ok)
            throw new Error();

        const student = await response.json();

        result.innerHTML = `

            <img
                src="http://localhost:3001${student.photo}"
            >

            <h2>${student.name}</h2>

            <p><b>ID :</b> ${student.studentId}</p>

            <p><b>Branch :</b> ${student.branch}</p>

            <p><b>Year :</b> ${student.year}</p>

            <p><b>Email :</b> ${student.email}</p>

        `;

    }

    catch {

        result.innerHTML =
        "<h2>Student Not Found</h2>";

    }

}