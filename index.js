function studentReport(students) {
    if (students.length === 0) {
        return {
            best: null,
            worst: null,
            passed: [],
            failed: []
        };
    }
    let bestStudent = students[0];
    let worstStudent = students[0];
    let passed = [];
    let failed = [];

    for (let s of students) {
        if (s.score > bestStudent.score) {
            bestStudent = s;
        }

        if (s.score < worstStudent.score) {
            worstStudent = s;
        }

        if (s.score >= 5) {
            passed.push(s.name);
        } else {
            failed.push(s.name);
        }
    }

    passed.sort();

    return {
        best: bestStudent.name,
        worst: worstStudent.name,
        passed: passed,
        failed: failed
    };
}