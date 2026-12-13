/**
 * ============================================================================
 * FAJANDAR JUNIOR COLLEGE, VAHOOR — ACADEMICS & CURRICULUM DATA FILE
 * ============================================================================
 *
 * Powers the Academic Streams overview on index.html and the complete
 * stream showcase, subject tables, and regulations on academics.html.
 *
 * MANUAL EDITING GUIDE:
 * 1. Keep double quotes ("...") for all keys and string values.
 * 2. You can add or update subject entries inside each stream's subjectGroups.
 * 3. Save the file and refresh index.html or academics.html in your browser.
 *
 * NOTE: Also managed safely by the local Admin Dashboard (/admin/).
 * ============================================================================
 */

window.FAJANDAR_ACADEMICS = {
    "pageHeader": {
        "breadcrumb": "Academics",
        "title": "Academic Programs & Curriculum",
        "subtitle": "Complete higher secondary educational curriculum across Arts, Commerce, and Science streams."
    },
    "homeSection": {
        "title": "Our Academic Streams",
        "subtitle": "Committed to providing rigorous and well-rounded curricula for Higher Secondary Certificate (HSC) education"
    },
    "showcase": {
        "featuredStream": {
            "title": "Arts Stream",
            "tag": "Humanities & Social Sciences",
            "image": "assets/images/academics-overview-arts.jpg",
            "imageAlt": "Stack of History, Political Science, and Sociology textbooks beside an open book, notebook, and pen",
            "description": "The Arts stream cultivates critical thinking, literary appreciation, social awareness, and ethical perspectives. Students explore human culture, society, languages, and history under guided academic mentorship.",
            "primaryButton": {
                "label": "View Subjects →",
                "href": "#arts-subjects"
            },
            "secondaryButton": {
                "label": "Option Structure",
                "href": "#arts-classes"
            }
        },
        "visualFrame": {
            "title": "Comprehensive HSC Curriculum",
            "subtitle": "Maharashtra State Board Aligned",
            "image": "assets/images/academics-overview-hsc.jpg",
            "imageAlt": "Stacked HSC textbooks with study notes, pen stand, and tabletop globe"
        },
        "highlightsHeading": "Key Highlights",
        "highlights": [
            {
                "lead": "Wide range",
                "text": "of approved subject combinations"
            },
            {
                "lead": "Development",
                "text": "of communication and analytical skills"
            },
            {
                "lead": "Guidance",
                "text": "for higher education and career opportunities"
            },
            {
                "lead": "Support",
                "text": "for competitive examinations & board success"
            }
        ]
    },
    "streams": [
        {
            "id": "arts-stream",
            "homeCardId": "home-stream-arts",
            "tabLabel": "Arts Stream (XI & XII)",
            "badgeClass": "badge-arts",
            "badgeLabel": "Humanities & Social Sciences",
            "homeTitle": "ARTS STREAM",
            "homeDescription": "The Arts stream cultivates critical thinking, literary appreciation, social awareness, and ethical perspectives under guided academic mentorship.",
            "homeStandards": "Class XI (FYJC) & Class XII (SYJC)",
            "homeCtaLabel": "Explore Arts Curriculum →",
            "curriculumTitle": "Arts Stream Curriculum (FYJC & SYJC)",
            "curriculumImage": "assets/images/academics-curriculum-arts.jpg",
            "curriculumImageAlt": "Open humanities book with reading glasses beside library bookshelves",
            "curriculumDescription": "The Arts stream provides students with an in-depth foundation in humanities, languages, and social disciplines. It develops literary flair, social analytical ability, and ethical reasoning.",
            "subjectsGridId": "arts-subjects",
            "subjectGroups": [
                {
                    "title": "Compulsory Subjects",
                    "items": [
                        "English (Compulsory Language)",
                        "Second Language: [Marathi / Hindi / Urdu — To Be Added]",
                        "Environmental Education (EVS)",
                        "Health & Physical Education"
                    ]
                },
                {
                    "title": "Optional / Elective Subjects",
                    "items": [
                        "History",
                        "Geography / Economics",
                        "Political Science / Sociology",
                        "[Additional Arts Electives — To Be Added]"
                    ]
                }
            ]
        },
        {
            "id": "commerce-stream",
            "homeCardId": "home-stream-commerce",
            "tabLabel": "Commerce Stream (XI & XII)",
            "badgeClass": "badge-commerce",
            "badgeLabel": "Business & Financial Studies",
            "homeTitle": "COMMERCE STREAM",
            "homeDescription": "The Commerce stream prepares students for modern trade, financial literacy, accounting, management, and commercial operations.",
            "homeStandards": "Class XI (FYJC) & Class XII (SYJC)",
            "homeCtaLabel": "Explore Commerce Curriculum →",
            "curriculumTitle": "Commerce Stream Curriculum (FYJC & SYJC)",
            "curriculumImage": "assets/images/academics-curriculum-commerce.jpg",
            "curriculumImageAlt": "Desktop calculator, financial chart sheets, pen, coffee mug, and laptop displaying bar graphs",
            "curriculumDescription": "The Commerce stream prepares students for modern trade, financial literacy, accountancy, economics, and commercial operations, building foundational competence for professional careers.",
            "subjectsGridId": "commerce-subjects",
            "subjectGroups": [
                {
                    "title": "Compulsory Subjects",
                    "items": [
                        "English (Compulsory Language)",
                        "Book Keeping & Accountancy (BK)",
                        "Organization of Commerce & Management (OCM)",
                        "Economics"
                    ]
                },
                {
                    "title": "Electives & Compulsory Co-curricular",
                    "items": [
                        "Secretarial Practice (SP) / Mathematics",
                        "Second Language: [Hindi / Marathi / IT — To Be Added]",
                        "Environmental Education (EVS)",
                        "Health & Physical Education"
                    ]
                }
            ]
        },
        {
            "id": "science-stream",
            "homeCardId": "home-stream-science",
            "tabLabel": "Science Stream (XI & XII)",
            "badgeClass": "badge-science",
            "badgeLabel": "Scientific Research & Technology",
            "homeTitle": "SCIENCE STREAM",
            "homeDescription": "The Science stream develops empirical inquiry and technical problem-solving through classroom instruction and practical laboratory experiments.",
            "homeStandards": "Class XI (FYJC) & Class XII (SYJC)",
            "homeCtaLabel": "Explore Science Curriculum →",
            "curriculumTitle": "Science Stream Curriculum (FYJC & SYJC)",
            "curriculumImage": "assets/images/academics-curriculum-science.jpg",
            "curriculumImageAlt": "Optical microscope beside Physics, Chemistry, and Biology textbooks, conical flask, and test tubes",
            "curriculumDescription": "The Science stream develops empirical inquiry, analytical methodology, and technical problem-solving through disciplined classroom instruction and dedicated laboratory experiments.",
            "subjectsGridId": "science-subjects",
            "subjectGroups": [
                {
                    "title": "Core Science Disciplines",
                    "items": [
                        "Physics (Theory & Practical Laboratory)",
                        "Chemistry (Theory & Practical Laboratory)",
                        "Biology (Theory & Practical Laboratory)",
                        "Mathematics & Statistics"
                    ]
                },
                {
                    "title": "Languages & Core Education",
                    "items": [
                        "English (Compulsory Language)",
                        "Second Language / [IT / CS Option — To Be Added]",
                        "Environmental Education (EVS)",
                        "Health & Physical Education"
                    ]
                }
            ]
        }
    ],
    "regulations": {
        "id": "general-academics",
        "tabLabel": "General Academic Regulations",
        "tag": "Institutional Guidelines",
        "title": "General Academic Regulations & Examination System",
        "groups": [
            {
                "title": "Attendance & Eligibility",
                "items": [
                    "Minimum 75% attendance required in both theory & practicals.",
                    "Completion of all term-work, journals, and project files.",
                    "Conduct and discipline as per Maharashtra State Board norms."
                ]
            },
            {
                "title": "Assessment Scheme",
                "items": [
                    "Unit Tests and Terminal Examinations in FYJC.",
                    "Internal Assessment & Practical Board Exams in SYJC.",
                    "Final HSC Board Examination as conducted by MSBSHSE."
                ]
            }
        ]
    }
};
