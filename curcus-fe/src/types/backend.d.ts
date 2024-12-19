interface ICourse {
    courseId: number;
    courseName: string;
    instructorName: string;
    categoryName: string;
    price: number;
    summary: string;
}

interface BestSellingCourse {
    courseId: int
    courseName: string;
    summary: string;
    totalDuration: number;
    Price: number;
    stepNumbers: number;
}

interface UserProfile {
    email: string;
    fullName: string;
    phone: string;
    birthday: string;
    streetAddress: string;
    cardName: string;
    cardNumber: string;
    cardProvider: string;
    taxNumber: string;
}

interface UpdatePassword {
    oldPassword: string;
    newPassword: string;
    confirmPassword: string;
}

interface Category {
    categoryId: number,
    categoryName: string,

}

interface InstructorCertificate {
    certificatesId: number;
    fullName: string;
    attachment: string;
    uploadDate: Date;
}