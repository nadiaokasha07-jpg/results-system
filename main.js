class Student {
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }
    #check(val, label) {
        if (val ===""|| isNaN(val)) {
            throw new Error("empty" + label);
        }
        const n = Number(val);
        if (n < 0|| n >100){
            throw new Error("range " + label);
        }
        return n;
    }
    set grade1(v) { this.#grade1= this.#check(v, "g1"); }
    get grade1() { return this.#grade1;}
    set grade2(v) { this.#grade2 = this.#check(v, "g2"); }
    get grade2() { return this.#grade2; }
    set grade3(v) { this.#grade3 = this.#check(v, "g3"); }
    get grade3() { return this.#grade3; }
    set attendance(v) { this.#attendance = this.#check(v, "att"); }
    get attendance() { return this.#attendance; }
    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
     }
    }
    const students = [];
    function addStudent(name, g1, g2, g3, att) {
        const s = new Student(name, g1, g2, g3, att);
        students.push(s);
        return s;
    }
    function getStatus(s) {
        if (s.attendance <50) return "absent";
        if (s.getAverage()>= 50) return "pass";
        if (s.getAverage() >=45) return "raafa";
        return "fail";
    }
    function applyRaafa(s) {
        if (getStatus(s) !== "raafa") return "not eligible";
        while (s.getAverage() < 50) s.grade1 += 1;
        return "applied";
    }
    const s1 = addStudent("Ali", 40, 48, 47, 80);
    console.log("Before:", getStatus(s1), s1.getAverage());
    applyRaafa(s1);
    console.log("After:", getStatus(s1), s1.getAverage());
     
