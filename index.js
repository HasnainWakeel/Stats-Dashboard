const roles = {
    student: {
        totalStudents: 1240,
        activeToday: 312,
        coursesEnrolled: 5,
        averageProgress: 68,
        assignmentsPending: 47,
        quizzesCompleted: 892,
        certificatesEarned: 156,
        attendanceRate: 91
    },
    instructor: {
        totalInstructors: 42,
        activeToday: 18,
        coursesTeaching: 27,
        totalStudents: 980,
        assignmentsToReview: 63,
        averageRating: 4.6,
        lecturesThisWeek: 34,
        completionRate: 84
    },
    admin: {
        totalUsers: 1282,
        newUsersThisWeek: 73,
        activeSessions: 221,
        coursesPublished: 58,
        pendingApprovals: 12,
        reportedIssues: 7,
        revenueThisMonth: 12450,
        systemUptime: 99.9
    }
};

let currentRole = null;

function randomize(value) {
    if (typeof value === 'number') {
        const result = value * (0.9 + Math.random() * 0.2);
        return Number.isInteger(value) ? Math.round(result) : Math.round(result * 10) / 10;
    }
    return value;
}

function renderStats(roleName) {
    const container = document.querySelector('.stats-info');
    const data = roles[roleName];

    container.innerHTML = '';

    document.getElementById('refreshBtn').classList.remove('hidden');

    Object.entries(data).forEach(function ([key, value]) {
        container.innerHTML += `
        <div class="card bg-base-100 shadow-xl p-6 hover:scale-105 transition-transform duration-300">
            <div class="card-body p-0">
                <p class="text-sm text-gray-400 capitalize">${key.replace(/([A-Z])/g, ' $1')}</p>
                <p class="text-3xl font-bold text-primary">${value}</p>
            </div>
        </div>`;
    });
}

function renderRandomStats(roleName) {
    const container = document.querySelector('.stats-info');
    const data = roles[roleName];

    container.innerHTML = '';

    Object.entries(data).forEach(function ([key, value]) {
        container.innerHTML += `
        <div class="card bg-base-100 shadow-xl p-6 hover:scale-105 transition-transform duration-300">
            <div class="card-body p-0">
                <p class="text-sm text-gray-400 capitalize">${key.replace(/([A-Z])/g, ' $1')}</p>
                <p class="text-3xl font-bold text-primary">${randomize(value)}</p>
            </div>
        </div>`;
    });
}

document.querySelectorAll('.btn-primary, .btn-secondary, .btn-accent').forEach(btn => {
    btn.addEventListener('click', function () {
        currentRole = btn.textContent.trim().toLowerCase();
        renderStats(currentRole);
    });
});

document.getElementById('refreshBtn').addEventListener('click', function () {
    if (currentRole) {
        renderRandomStats(currentRole);
    }
});