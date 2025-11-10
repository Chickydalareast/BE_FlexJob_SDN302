// scripts/seed.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "../src/models/user.model.js";
import Category from "../src/models/categories.model.js";
import CompanyProfile from "../src/models/companyprofile.model.js";
import Job from "../src/models/jobs.model.js";
import CvProfile from "../src/models/cvprofile.model.js";
import Application from "../src/models/application.model.js";
import Package from "../src/models/package.model.js";

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Connected to MongoDB");

        // Xóa dữ liệu cũ
        console.log("🗑️  Clearing old data...");
        await User.deleteMany({});
        await Category.deleteMany({});
        await CompanyProfile.deleteMany({});
        await Job.deleteMany({});
        await CvProfile.deleteMany({});
        await Application.deleteMany({});
        await Package.deleteMany({});

        // 1. TẠO ADMIN
        console.log("👤 Creating admin...");
        const hashedPassword = await bcrypt.hash("Admin@123", 10);
        const admin = await User.create({
            firstName: "Admin",
            lastName: "System",
            email: "admin@flexjob.com",
            password: hashedPassword,
            role: "ADMIN",
            isVerified: true,
        });

        // 2. TẠO CATEGORIES
        console.log("📂 Creating categories...");
        const categories = await Category.insertMany([
            { categoryName: "Software Engineering" },
            { categoryName: "Data Science & AI" },
            { categoryName: "DevOps & Cloud" },
            { categoryName: "Mobile Development" },
            { categoryName: "UI/UX Design" },
            { categoryName: "Product Management" },
            { categoryName: "Quality Assurance" },
            { categoryName: "Business Analysis" },
            { categoryName: "Digital Marketing" },
            { categoryName: "Sales & Customer Success" },
        ]);

   
        // 4. TẠO EMPLOYERS & COMPANIES
        console.log("🏢 Creating employers and companies...");
        const companies = [
            {
                name: "TechViet Solutions",
                industry: "IT",
                size: "200-499",
                address: "123 Lê Lợi, Q.1",
                location: "TP.HCM",
                about:
                    "Công ty phát triển phần mềm hàng đầu Việt Nam, chuyên về outsourcing và product development.",
                benefits: [
                    "Lương 13-15 tháng",
                    "Bảo hiểm đầy đủ",
                    "Môi trường quốc tế",
                ],
                website: "https://techviet.com",
                email: "hr@techviet.com",
                phone: "0901234567",
            },
            {
                name: "Startup AI Hub",
                industry: "AI & Machine Learning",
                size: "10-49",
                address: "456 Trần Hưng Đạo, Q.5",
                location: "TP.HCM",
                about:
                    "Startup công nghệ AI tiên phong trong giải pháp automation và chatbot.",
                benefits: [
                    "Cổ phần công ty",
                    "Flexible working time",
                    "Budget học tập",
                ],
                website: "https://aistartuphub.com",
                email: "careers@aistartuphub.com",
                phone: "0912345678",
            },
            {
                name: "VinTech Group",
                industry: "Technology",
                size: "1000+",
                address: "789 Võ Văn Tần, Q.3",
                location: "Hà Nội",
                about:
                    "Tập đoàn công nghệ lớn nhất Việt Nam, đầu tư vào nhiều lĩnh vực từ FinTech đến IoT.",
                benefits: [
                    "Lương cạnh tranh",
                    "Thưởng KPI hấp dẫn",
                    "Du lịch hàng năm",
                ],
                website: "https://vintech.vn",
                email: "recruitment@vintech.vn",
                phone: "0923456789",
            },
            {
                name: "FPT Software",
                industry: "IT Services",
                size: "1000+",
                address: "17 Duy Tân, Cầu Giấy",
                location: "Hà Nội",
                about:
                    "Công ty phần mềm số 1 Việt Nam với hơn 30 năm kinh nghiệm.",
                benefits: [
                    "Đào tạo chuyên sâu",
                    "Cơ hội làm việc ở nước ngoài",
                    "Chế độ phúc lợi tốt",
                ],
                website: "https://fptsoftware.com",
                email: "careers@fpt.com",
                phone: "0934567890",
            },
            {
                name: "Shopee Vietnam",
                industry: "E-commerce",
                size: "1000+",
                address: "The Vista Verde, Q.2",
                location: "TP.HCM",
                about:
                    "Sàn thương mại điện tử hàng đầu Đông Nam Á.",
                benefits: [
                    "Lương cao",
                    "Thưởng theo performance",
                    "Gym & Spa miễn phí",
                ],
                website: "https://careers.shopee.vn",
                email: "talent@shopee.com",
                phone: "0945678901",
            },
        ];

        const employerUsers = [];
        const companyProfiles = [];

        for (const comp of companies) {
            const employer = await User.create({
                firstName: comp.name.split(" ")[0],
                lastName: "HR",
                email: comp.email,
                password: hashedPassword,
                role: "EMPLOYER",
                isVerified: true,
            });
            employerUsers.push(employer);

            const company = await CompanyProfile.create({
                companyName: comp.name,
                user: employer._id,
                aboutUs: comp.about,
                benefit: comp.benefits,
                address: comp.address,
                location: comp.location,
                industry: comp.industry,
                companySize: comp.size,
                website: comp.website,
                email: comp.email,
                phone: comp.phone,
                isApproved: true,
                status: true,
            });
            companyProfiles.push(company);

            employer.companyProfile = company._id;
            await employer.save();
        }

        // 5. TẠO JOBS
        console.log("💼 Creating jobs...");
        const jobTemplates = [
            {
                title: "Senior Full Stack Developer",
                description:
                    "We're looking for an experienced Full Stack Developer to join our team. You'll work on cutting-edge projects using React, Node.js, and cloud technologies.",
                requirements: [
                    "5+ years of experience in web development",
                    "Strong knowledge of React, Node.js, MongoDB",
                    "Experience with AWS or Azure",
                    "Good English communication",
                ],
                benefits: [
                    "Competitive salary up to $3000",
                    "Annual bonus",
                    "Health insurance",
                    "Flexible working hours",
                ],
                experienceYears: 5,
                level: "Senior",
                jobType: "Full-time",
                salary: { min: 2000, max: 3000, currency: "USD" },
            },
            {
                title: "Junior Frontend Developer",
                description:
                    "Great opportunity for fresh graduates or developers with 1-2 years of experience. You'll work with modern frameworks like React and Vue.js.",
                requirements: [
                    "1-2 years of experience or fresh graduate",
                    "Knowledge of HTML, CSS, JavaScript",
                    "Familiar with React or Vue.js",
                    "Passionate about UI/UX",
                ],
                benefits: [
                    "Salary: 500-800 USD",
                    "Training program",
                    "Young and dynamic environment",
                ],
                experienceYears: 1,
                level: "Junior",
                jobType: "Full-time",
                salary: { min: 500, max: 800, currency: "USD" },
            },
            {
                title: "AI/ML Engineer",
                description:
                    "Join our AI team to build innovative machine learning solutions. You'll work on NLP, computer vision, and predictive analytics projects.",
                requirements: [
                    "3+ years in AI/ML",
                    "Strong Python, TensorFlow/PyTorch",
                    "Experience with deep learning",
                    "Master's degree preferred",
                ],
                benefits: [
                    "Salary up to $4000",
                    "Stock options",
                    "Conference budget",
                    "Latest hardware",
                ],
                experienceYears: 3,
                level: "Mid",
                jobType: "Full-time",
                salary: { min: 2500, max: 4000, currency: "USD" },
            },
            {
                title: "DevOps Engineer",
                description:
                    "We need a DevOps expert to manage our cloud infrastructure and CI/CD pipelines. Experience with Kubernetes is a must.",
                requirements: [
                    "3+ years DevOps experience",
                    "Expert in Docker, Kubernetes",
                    "AWS/GCP/Azure certification",
                    "Scripting: Bash, Python",
                ],
                benefits: [
                    "Salary: 1500-2500 USD",
                    "Remote work option",
                    "Certification support",
                ],
                experienceYears: 3,
                level: "Mid",
                jobType: "Full-time",
                salary: { min: 1500, max: 2500, currency: "USD" },
            },
            {
                title: "UI/UX Designer",
                description:
                    "Design beautiful and intuitive user interfaces for web and mobile applications. Work closely with product and engineering teams.",
                requirements: [
                    "2+ years UI/UX experience",
                    "Proficient in Figma, Sketch",
                    "Portfolio required",
                    "Understanding of design systems",
                ],
                benefits: [
                    "Salary: 800-1500 USD",
                    "Creative environment",
                    "Design tools provided",
                ],
                experienceYears: 2,
                level: "Mid",
                jobType: "Full-time",
                salary: { min: 800, max: 1500, currency: "USD" },
            },
            {
                title: "Mobile App Developer (React Native)",
                description:
                    "Build cross-platform mobile applications using React Native. You'll work on apps used by millions of users.",
                requirements: [
                    "2+ years React Native",
                    "Experience with iOS/Android",
                    "Knowledge of native modules",
                    "Published apps in App Store/Play Store",
                ],
                benefits: [
                    "Salary: 1000-2000 USD",
                    "Latest MacBook Pro",
                    "Performance bonus",
                ],
                experienceYears: 2,
                level: "Mid",
                jobType: "Full-time",
                salary: { min: 1000, max: 2000, currency: "USD" },
            },
        ];

        const jobs = [];
        for (let i = 0; i < companyProfiles.length; i++) {
            const company = companyProfiles[i];
            // Mỗi công ty đăng 3-5 jobs
            const numJobs = Math.floor(Math.random() * 3) + 3;

            for (let j = 0; j < numJobs; j++) {
                const template =
                    jobTemplates[
                        Math.floor(Math.random() * jobTemplates.length)
                    ];
                const category =
                    categories[Math.floor(Math.random() * categories.length)];

                const job = await Job.create({
                    company: company._id,
                    category: category._id,
                    title: template.title,
                    description: template.description,
                    requirements: template.requirements,
                    benefits: template.benefits,
                    experienceYears: template.experienceYears,
                    level: template.level,
                    jobType: template.jobType,
                    location: company.location,
                    isRemote: Math.random() > 0.5,
                    salary: template.salary,
                    datePosted: new Date(
                        Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
                    ),
                    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                    views: Math.floor(Math.random() * 500),
                });
                jobs.push(job);
            }
        }

        // 6. TẠO JOB SEEKERS & CV PROFILES
        console.log("👨‍💼 Creating job seekers...");
        const jobSeekers = [];
        const firstNames = [
            "An",
            "Bình",
            "Cường",
            "Dũng",
            "Hải",
            "Khoa",
            "Long",
            "Minh",
            "Nam",
            "Phúc",
        ];
        const lastNames = [
            "Nguyễn",
            "Trần",
            "Lê",
            "Phạm",
            "Hoàng",
            "Võ",
            "Đặng",
            "Bùi",
            "Đỗ",
            "Ngô",
        ];

        for (let i = 0; i < 20; i++) {
            const firstName =
                firstNames[Math.floor(Math.random() * firstNames.length)];
            const lastName =
                lastNames[Math.floor(Math.random() * lastNames.length)];

            const jobSeeker = await User.create({
                firstName,
                lastName,
                email: `${firstName.toLowerCase()}${i}@gmail.com`,
                password: hashedPassword,
                role: "JOBSEEKER",
                isVerified: true,
            });

            const cvProfile = await CvProfile.create({
                user: jobSeeker._id,
                skills: [
                    "JavaScript",
                    "React",
                    "Node.js",
                    "MongoDB",
                    "Git",
                ].slice(0, Math.floor(Math.random() * 3) + 3),
                education: [
                    {
                        school: "Đại học Bách Khoa TP.HCM",
                        degree: "Bachelor",
                        fieldOfStudy: "Computer Science",
                        startDate: new Date("2018-09-01"),
                        endDate: new Date("2022-06-30"),
                        description:
                            "GPA: 3.5/4.0. Focused on software engineering and data structures.",
                    },
                ],
                experience: [
                    {
                        company: "Startup ABC",
                        position: "Junior Developer",
                        startDate: new Date("2022-07-01"),
                        endDate: new Date("2024-12-31"),
                        description:
                            "Developed web applications using React and Node.js. Collaborated with cross-functional teams.",
                        location: "TP.HCM",
                    },
                ],
                description:
                    "Passionate software developer with strong problem-solving skills. Looking for opportunities to grow in a dynamic environment.",
                certifications: ["AWS Certified Developer", "React Professional"],
                number: `09${Math.floor(Math.random() * 100000000)}`,
            });

            jobSeeker.cvProfile = cvProfile._id;
            await jobSeeker.save();
            jobSeekers.push(jobSeeker);
        }

        // 7. TẠO APPLICATIONS
        console.log("📝 Creating applications...");
        for (const jobSeeker of jobSeekers) {
            // Mỗi job seeker apply 2-5 jobs
            const numApplications = Math.floor(Math.random() * 4) + 2;
            const appliedJobs = [];

            for (let i = 0; i < numApplications; i++) {
                let randomJob;
                do {
                    randomJob = jobs[Math.floor(Math.random() * jobs.length)];
                } while (appliedJobs.includes(randomJob._id.toString()));

                appliedJobs.push(randomJob._id.toString());

                const statuses = ["APPLIED", "REJECTED", "HIRED"];
                const application = await Application.create({
                    job: randomJob._id,
                    cv: jobSeeker.cvProfile,
                    user: jobSeeker._id,
                    applicationDate: new Date(
                        Date.now() - Math.random() * 20 * 24 * 60 * 60 * 1000
                    ),
                    status: statuses[Math.floor(Math.random() * statuses.length)],
                    noted: "Looking forward to hearing from you!",
                });

                // Update job applicants
                await Job.findByIdAndUpdate(randomJob._id, {
                    $push: { applicants: application._id },
                });
            }
        }

        console.log("✅ Seed data completed successfully!");
        console.log(`
📊 Summary:
- Admin: 1
- Categories: ${categories.length}
- Packages: ${packages.length}
- Employers: ${employerUsers.length}
- Companies: ${companyProfiles.length}
- Jobs: ${jobs.length}
- Job Seekers: ${jobSeekers.length}
- Applications: ~${jobSeekers.length * 3}

🔐 Login credentials:
Admin: admin@flexjob.com / Admin@123
Employers: Use company emails / Admin@123
Job Seekers: an0@gmail.com, binh1@gmail.com, ... / Admin@123
        `);

        process.exit(0);
    } catch (error) {
        console.error("❌ Error seeding data:", error);
        process.exit(1);
    }
};

seedData();