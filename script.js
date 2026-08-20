function addCourse() {
    const name = document.getElementById("courseName").value.trim();
    const description = document.getElementById("courseDescription").value.trim();
    const progress = document.getElementById("courseProgress").value;

    if (name === "" || description === "" || progress === "") {
        alert("Please fill all fields!");
        return;
    }

    if (progress < 0 || progress > 100) {
        alert("Progress must be between 0 and 100!");
        return;
    }

    const course = {
        id: Date.now(),
        name: name,
        description: description,
        progress: progress
    };

    let courses = JSON.parse(localStorage.getItem("courses")) || [];

    courses.push(course);

    localStorage.setItem("courses", JSON.stringify(courses));

    document.getElementById("courseName").value = "";
    document.getElementById("courseDescription").value = "";
    document.getElementById("courseProgress").value = "";

    displayCourses();
}

function displayCourses() {
    const courseList = document.getElementById("courseList");

    if (!courseList) return;

    const courses = JSON.parse(localStorage.getItem("courses")) || [];

    courseList.innerHTML = "";

    courses.forEach(function(course) {

        courseList.innerHTML += `
            <div class="course-card">
                <h3>📘 ${course.name}</h3>

                <p>${course.description}</p>

                <div class="progress-bar">
                    <div class="progress" style="width: ${course.progress}%"></div>
                </div>

                <span>${course.progress}% Completed</span>

                <br><br>

                <button class="edit-btn" onclick="editCourse(${course.id})">
    ✏️ Edit
</button>

<button class="delete-btn" onclick="deleteCourse(${course.id})">
    🗑️ Delete
</button>
            </div>
        `;
    });
}

function deleteCourse(id) {

    let courses = JSON.parse(localStorage.getItem("courses")) || [];

    courses = courses.filter(function(course) {
        return course.id !== id;
    });

    localStorage.setItem("courses", JSON.stringify(courses));

    displayCourses();
}

function editCourse(id) {

    let courses =
        JSON.parse(localStorage.getItem("courses")) || [];

    const course =
        courses.find(function(course) {
            return course.id === id;
        });

    if (!course) return;

    const newName =
        prompt("Enter course name:", course.name);

    if (newName === null || newName.trim() === "") {
        return;
    }

    const newDescription =
        prompt(
            "Enter course description:",
            course.description
        );

    if (
        newDescription === null ||
        newDescription.trim() === ""
    ) {
        return;
    }

    const newProgress =
        prompt(
            "Enter progress (0-100):",
            course.progress
        );

    if (
        newProgress === null ||
        newProgress < 0 ||
        newProgress > 100
    ) {
        alert("Progress must be between 0 and 100!");
        return;
    }

    course.name = newName.trim();
    course.description = newDescription.trim();
    course.progress = newProgress;

    localStorage.setItem(
        "courses",
        JSON.stringify(courses)
    );

    displayCourses();
}

displayCourses();

function addSkill() {

    const name = document.getElementById("skillName").value.trim();
    const level = document.getElementById("skillLevel").value;

    if (name === "" || level === "") {
        alert("Please enter skill name and select skill level!");
        return;
    }

    const skill = {
        id: Date.now(),
        name: name,
        level: level
    };

    let skills = JSON.parse(localStorage.getItem("skills")) || [];

    skills.push(skill);

    localStorage.setItem("skills", JSON.stringify(skills));

    document.getElementById("skillName").value = "";
    document.getElementById("skillLevel").value = "";

    displaySkills();
}

function displaySkills() {

    const skillList = document.getElementById("skillList");

    if (!skillList) return;

    const skills = JSON.parse(localStorage.getItem("skills")) || [];

    skillList.innerHTML = "";

    skills.forEach(function(skill) {

        skillList.innerHTML += `
            <div class="skill-card">

                <div>
                    <h3>🛠️ ${skill.name}</h3>
                    <span class="skill-level">
                        ${skill.level}
                    </span>
                </div>

                <button
    class="edit-btn"
    onclick="editSkill(${skill.id})">
    ✏️ Edit
</button>

<button
    class="delete-btn"
    onclick="deleteSkill(${skill.id})">
    🗑️ Delete
</button>

            </div>
        `;
    });
}

function deleteSkill(id) {

    let skills = JSON.parse(localStorage.getItem("skills")) || [];

    skills = skills.filter(function(skill) {
        return skill.id !== id;
    });

    localStorage.setItem("skills", JSON.stringify(skills));

    displaySkills();
}

function editSkill(id) {

    let skills =
        JSON.parse(localStorage.getItem("skills")) || [];

    const skill =
        skills.find(function(skill) {
            return skill.id === id;
        });

    if (!skill) return;

    const newName =
        prompt("Enter skill name:", skill.name);

    if (newName === null || newName.trim() === "") {
        return;
    }

    const newLevel =
        prompt(
            "Enter skill level (Beginner / Intermediate / Advanced):",
            skill.level
        );

    if (newLevel === null || newLevel.trim() === "") {
        return;
    }

    skill.name = newName.trim();
    skill.level = newLevel.trim();

    localStorage.setItem(
        "skills",
        JSON.stringify(skills)
    );

    displaySkills();
}

displaySkills();

function updateDashboard() {

    const courseCount = document.getElementById("courseCount");
    const skillCount = document.getElementById("skillCount");
    const progressValue = document.getElementById("progressValue");

    const courses = JSON.parse(localStorage.getItem("courses")) || [];
    const skills = JSON.parse(localStorage.getItem("skills")) || [];

    // Course count
    if (courseCount) {
        courseCount.textContent = courses.length;
    }

    // Skill count
    if (skillCount) {
        skillCount.textContent = skills.length;
    }

    // Progress calculation
    if (progressValue) {

        if (courses.length === 0) {
            progressValue.textContent = "0%";
            return;
        }

        let totalProgress = 0;
        let validCourses = 0;

        courses.forEach(function(course) {

            const progress = Number(course.progress);

            if (!isNaN(progress)) {
                totalProgress += progress;
                validCourses++;
            }
        });

        if (validCourses > 0) {
            const average =
                Math.round(totalProgress / validCourses);

            progressValue.textContent = average + "%";
        } else {
            progressValue.textContent = "0%";
        }
    }
}

updateDashboard();

function displayProgressPage() {

    const totalCourses = document.getElementById("totalCourses");

    if (!totalCourses) return;

    const completedCourses =
        document.getElementById("completedCourses");

    const inProgressCourses =
        document.getElementById("inProgressCourses");

    const averageProgress =
        document.getElementById("averageProgress");

    const progressCourseList =
        document.getElementById("progressCourseList");

    const courses =
        JSON.parse(localStorage.getItem("courses")) || [];

    totalCourses.textContent = courses.length;

    let completed = 0;
    let inProgress = 0;
    let total = 0;

    progressCourseList.innerHTML = "";

    courses.forEach(function(course) {

        const progress = Number(course.progress) || 0;

        total += progress;

        if (progress >= 100) {
            completed++;
        } else {
            inProgress++;
        }

        progressCourseList.innerHTML += `
            <div class="progress-course-card">

                <h3>📘 ${course.name}</h3>

                <p>${course.description}</p>

                <div class="progress-bar">
                    <div class="progress"
                         style="width: ${progress}%">
                    </div>
                </div>

                <span class="progress-percentage">
                    ${progress}% Completed
                </span>

            </div>
        `;
    });

    completedCourses.textContent = completed;

    inProgressCourses.textContent = inProgress;

    if (courses.length > 0) {

        const average =
            Math.round(total / courses.length);

        averageProgress.textContent = average + "%";

    } else {

        averageProgress.textContent = "0%";
    }
}

displayProgressPage();

function saveProfile() {

    const profile = {
        name: document.getElementById("studentName").value.trim(),
        email: document.getElementById("studentEmail").value.trim(),
        college: document.getElementById("studentCollege").value.trim(),
        branch: document.getElementById("studentBranch").value.trim(),
        year: document.getElementById("studentYear").value
    };

    if (
        profile.name === "" ||
        profile.email === "" ||
        profile.college === "" ||
        profile.branch === "" ||
        profile.year === ""
    ) {
        alert("Please fill all profile details!");
        return;
    }

    localStorage.setItem(
        "studentProfile",
        JSON.stringify(profile)
    );

    displayProfile();

    alert("Profile saved successfully! 🎉");
}

function displayProfile() {

    const nameInput = document.getElementById("studentName");

    if (!nameInput) return;

    const profile =
        JSON.parse(localStorage.getItem("studentProfile"));

    if (!profile) return;

    document.getElementById("studentName").value =
        profile.name;

    document.getElementById("studentEmail").value =
        profile.email;

    document.getElementById("studentCollege").value =
        profile.college;

    document.getElementById("studentBranch").value =
        profile.branch;

    document.getElementById("studentYear").value =
        profile.year;

    document.getElementById("displayName").textContent =
        profile.name;

    document.getElementById("displayEmail").textContent =
        profile.email;
}

displayProfile();

function displayDashboardProfile() {

    const dashboardName =
        document.getElementById("dashboardName");

    if (!dashboardName) return;

    const profile =
        JSON.parse(localStorage.getItem("studentProfile"));

    if (profile && profile.name) {
        dashboardName.textContent = profile.name;
    }
}

displayDashboardProfile();

function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    localStorage.setItem("darkMode", isDark);

    updateThemeButton();
}

function updateThemeButton() {

    const button =
        document.getElementById("themeToggle");

    if (!button) return;

    const isDark =
        document.body.classList.contains("dark-mode");

    button.textContent =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}

function loadTheme() {

    const darkMode =
        localStorage.getItem("darkMode");

    if (darkMode === "true") {
        document.body.classList.add("dark-mode");
    }

    updateThemeButton();
}

loadTheme();

function loginUser(event) {

    event.preventDefault();

    const email =
        document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value;

    const message =
        document.getElementById("loginMessage");

    const account =
        JSON.parse(localStorage.getItem("studentAccount"));

    if (!account) {
        message.textContent =
            "No account found. Please create an account first.";
        return;
    }

    if (
        email === account.email &&
        password === account.password
    ) {

        localStorage.setItem("loggedIn", "true");

        window.location.href = "index.html";

    } else {

        message.textContent =
            "Invalid email or password!";
    }
}

function logoutUser() {

    localStorage.removeItem("loggedIn");

    window.location.href = "login.html";
}

function registerUser(event) {

    event.preventDefault();

    const name =
        document.getElementById("registerName").value.trim();

    const email =
        document.getElementById("registerEmail").value.trim();

    const password =
        document.getElementById("registerPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message =
        document.getElementById("registerMessage");

    if (password !== confirmPassword) {

        message.textContent = "Passwords do not match!";
        return;
    }

    if (password.length < 4) {

        message.textContent =
            "Password must be at least 4 characters!";

        return;
    }

    const account = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem(
        "studentAccount",
        JSON.stringify(account)
    );

    message.textContent =
        "Account created successfully! 🎉";

    setTimeout(function() {
        window.location.href = "login.html";
    }, 1000);
}

function searchCourses() {

    const searchInput =
        document.getElementById("courseSearch");

    const courseList =
        document.getElementById("courseList");

    if (!searchInput || !courseList) {
        return;
    }

    const search =
        searchInput.value.toLowerCase();

    const courses =
        JSON.parse(localStorage.getItem("courses")) || [];

    const filteredCourses =
        courses.filter(function(course) {

            return (
                course.name.toLowerCase().includes(search) ||
                course.description.toLowerCase().includes(search)
            );

        });

    courseList.innerHTML = "";

    if (filteredCourses.length === 0) {

        courseList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <h3>No courses found</h3>
                <p>Try searching with another course name.</p>
            </div>
        `;

        return;
    }

    filteredCourses.forEach(function(course) {

        courseList.innerHTML += `
            <div class="course-card">

                <h3>📘 ${course.name}</h3>

                <p>${course.description}</p>

                <div class="progress-bar">
                    <div class="progress"
                         style="width: ${course.progress}%">
                    </div>
                </div>

                <span>${course.progress}% Completed</span>

                <br><br>

                <button
                    class="edit-btn"
                    onclick="editCourse(${course.id})">
                    ✏️ Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteCourse(${course.id})">
                    🗑️ Delete
                </button>

            </div>
        `;
    });
}


function searchSkills() {

    const searchInput =
        document.getElementById("skillSearch");

    const skillList =
        document.getElementById("skillList");

    if (!searchInput || !skillList) {
        return;
    }

    const search =
        searchInput.value.toLowerCase();

    const skills =
        JSON.parse(localStorage.getItem("skills")) || [];

    const filteredSkills =
        skills.filter(function(skill) {

            return (
                skill.name.toLowerCase().includes(search) ||
                skill.level.toLowerCase().includes(search)
            );

        });

    skillList.innerHTML = "";

    if (filteredSkills.length === 0) {

        skillList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <h3>No skills found</h3>
                <p>Try searching with another skill name.</p>
            </div>
        `;

        return;
    }

    filteredSkills.forEach(function(skill) {

        skillList.innerHTML += `
            <div class="skill-card">

                <div>
                    <h3>🛠️ ${skill.name}</h3>

                    <span class="skill-level">
                        ${skill.level}
                    </span>
                </div>

                <div>

                    <button
                        class="edit-btn"
                        onclick="editSkill(${skill.id})">
                        ✏️ Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteSkill(${skill.id})">
                        🗑️ Delete
                    </button>

                </div>

            </div>
        `;
    });
}