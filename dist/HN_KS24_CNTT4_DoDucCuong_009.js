let idUSer = "101";
class User {
    constructor(name, email, phone) {
        this.id = autoID();
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.purchasedCourses = [];
        this.discounts = [];
    }
    getDetails() {
        console.log(`Id:${this.id},Ten khach hang:${this.name},Email khach hang:${this.email},SDT:${this.phone},
        Danh sach khoa hoc da mua:${this.purchasedCourses},Danh sach ma giam gia:${this.discounts}`);
    }
    buyCourse(course) {
        let max = this.discounts[0];
        if (this.discounts) {
            for (const index in this.discounts) {
                if (this.discounts[index] > max) {
                    max = this.discounts[index];
                }
            }
            this.purchasedCourses.push(course);
        }
    }
}
function autoID() {
    return `${Number(idUSer) + 1}`;
}
class Course {
    constructor(courseName, price, duration) {
        this.courseId = autoID();
        this.courseName = courseName;
        this.price = price;
        this.duration = duration;
    }
    displayCourse() {
        console.log(`Ma khoa hoc:${this.courseId},Ten khoa hoc:${this.courseName},Gia tien:${this.price},
        Thoi gian cua khoa hoc:${this.duration},So nguoi mua:${this.students}`);
    }
    getCourse(discounts) {
        return `So luong khoa hoc da mua la:${this.students + 1}`;
    }
}
class FreeCourse extends Course {
    getCertificate() {
        return `Mien phi,khong co chung chi`;
    }
    getRefundPolicy() {
        return `Khong co chinh sach hoan tien`;
    }
}
class PaidCourse extends Course {
    getCertificate() {
        return `Phai tra phi,co cap chung chi`;
    }
    getRefundPolicy() {
        return `Chinh sach hoan tien:Hoan lai tien neu nhu thoi gian hoc duoi 2 gio`;
    }
}
class CourseManager {
    constructor() {
        this.courses = [];
        this.users = [];
        this.discounts = [];
    }
    addCourse(type, courseName, coursePrice, courseDuration) {
        let typed = type;
        if (type = "free") {
            this.courses.push(new FreeCourse(courseName, coursePrice, courseDuration));
        }
        else if (type = "paid") {
            this.courses.push(new PaidCourse(courseName, coursePrice, courseDuration));
        }
    }
    createUser(name, email, phone) {
        this.users.push(new User(name, email, phone));
    }
    createNewDiscount(discountCode, discountValue) {
        const newDiscount = [];
        newDiscount.push();
    }
    handleBuyCourse(userId, courseId) {
        return;
    }
    handleRefundCourse(userId, courseId) {
        return;
    }
    listCourses(numOfStudents) {
        console.log(`${this.courses.map((item, index, purchasedCourses) => purchasedCourses[index])}`);
    }
    showUserInformation(email) {
        let user = this.users.find(item => item.email === email);
        if (user) {
            console.log("Cac Khoa hoc da mua la: ");
            for (const index in user) {
                console.log(user.purchasedCourses[index]);
            }
        }
        else {
            console.log("Khong tim thay khoa hoc");
        }
    }
    calculateTotalRevenue() {
        return;
    }
    giftDiscount(userId, discountCode) {
    }
    getCertificate(userId) {
    }
    getRefundPolicy(courseId) {
        const disCourse = this.courses.find(item => item.courseId === courseId);
        if (disCourse) {
            console.log(disCourse.getRefundPolicy());
        }
        else {
            console.log("Khong tim thay san pham");
        }
    }
}
let choice;
do {
    choice = prompt(`
        1.Them nguoi dung
        2.Them khoa hoc
        3.Them ma giam gia
        4.Mua khoa hoc
        5.Hoan tien khoa hoc
        6.Hien thi danh sach khoa hoc
        7.Hien thi thong tin nguoi dung
        8.Tinh tong doanh thu tu cac khoa hoc da ban
        9.Tang ma giam gia cho nguoi dung
        10.Hien thi toan bo chung chi cho nguoi dung
        11.Hien thi chinh sach hoan tien
        12.Thoat chuong trinh
        Lua chon cua ban
    `);
    switch (choice) {
        case 1:
            let name = prompt("Nhap ten: ");
            let email = prompt("Nhap email: ");
            let phone = prompt("Nhap phone: ");
            const newUser = new CourseManager();
            newUser.createUser(name, email, phone);
            break;
        case 2:
            let type = prompt("free | paid");
            let nameCourse = prompt("Nhap ten khoa hoc: ");
            let price = prompt("Nhap gia tien: ");
            let duration = prompt("Nhap thoi gian hoc cua khoa hoc: ");
            if (isNaN(Number(price)) || isNaN(Number(duration))) {
                console.log("Gia tri nhap vao khong hop le!");
                break;
            }
            if (type === "free") {
                const newCourse = new CourseManager();
                newCourse.addCourse(type, nameCourse, Number(price), Number(duration));
            }
            else if (type === "paid") {
                const newCourse = new CourseManager();
                newCourse.addCourse(type, nameCourse, Number(price), Number(duration));
            }
            else {
                console.log("Gia tri khong hop le!");
            }
            break;
        case 3:
            let discountCode = prompt("Nhap ten ma giam gia: ");
            let value = prompt("Nhap phan tram giam gia: ");
            if (isNaN(Number(value))) {
                console.log("Gia tri nhap vao khong hop le!");
                break;
            }
            const newDisCourse = new CourseManager();
            newDisCourse.createNewDiscount(discountCode, Number(price));
            break;
        case 4:
            break;
        case 5:
            break;
        case 6:
            newUser.listCourses();
            break;
        case 7:
            let emails = prompt("Nhap email nguoi dung muon xem thong tin:");
            newUser.showUserInformation(emails);
            break;
        case 8:
            break;
        case 9:
            break;
        case 10:
            break;
        case 11:
            let idC = prompt("Nhap id");
            newUser.getRefundPolicy(idC);
            break;
        case 12:
            console.log("Thoat chuong trinh");
            break;
        default:
            console.log("Lua chon khong hop le!");
    }
} while (choice != 12);
