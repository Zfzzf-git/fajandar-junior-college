/**
 * ============================================================================
 * FAJANDAR JUNIOR COLLEGE, VAHOOR — STAFF & FACULTY DATA FILE
 * ============================================================================
 *
 * Powers staff.html (Principal profile, department faculty grids, and
 * administrative & laboratory support personnel).
 *
 * MANUAL EDITING GUIDE:
 * 1. To update a teacher's photo, set "photo" to the relative path inside
 *    "staff photographs/..." and leave "placeholder" as "".
 * 2. If a teacher does not have a photo yet, leave "photo" as "" and set
 *    "placeholder" (e.g. "A3", "S5").
 * 3. Keep double quotes ("...") for keys and string values.
 *
 * NOTE: Also managed safely by the local Admin Dashboard (/admin/).
 * ============================================================================
 */

window.FAJANDAR_STAFF = {
    "pageHeader": {
        "breadcrumb": "Staff & Faculty",
        "title": "College Staff & Faculty Directory",
        "subtitle": "Profiles of our dedicated educators guiding students across Arts, Commerce, and Science streams."
    },
    "principal": {
        "tag": "College Principal",
        "name": "Fajandar Raheel Shamsuddin",
        "photo": "staff photographs/Fajandar-Raheel-SIR.png",
        "photoAlt": "Principal Fajandar Raheel Shamsuddin",
        "designation": "Principal • B.Sc., B.Ed. • Mathematics / Science",
        "description": "Institutional Head overseeing academic quality and discipline across Arts, Commerce, and Science."
    },
    "departments": [
        {
            "id": "arts-teaching-staff",
            "tabLabel": "Arts Faculty",
            "streamTag": "Arts Stream",
            "title": "Arts Faculty",
            "badgeStyle": "arts",
            "countSummary": "3 Teachers | 3 Male · 0 Female",
            "infoNoteHighlight": "",
            "infoNoteText": "",
            "members": [
                {
                    "id": "arts-1",
                    "name": "Ateeque Ahmed Abdul Raheem",
                    "photo": "staff photographs/Ateeque-Ahmed-Abdul-Raheem.png",
                    "photoAlt": "Ateeque Ahmed Abdul Raheem — Arts Teacher",
                    "placeholder": "",
                    "designation": "Arts Teacher — M.A., B.Ed.",
                    "qualifications": [
                        "History • Economics • Political Science"
                    ],
                    "badgeLabel": "Arts Faculty",
                    "badgeClass": "badge-arts",
                    "extraNote": ""
                },
                {
                    "id": "arts-2",
                    "name": "Wasgare Juned Abdul Azizd",
                    "photo": "staff photographs/Wasgare-Juned-Abdul-Azizd.png",
                    "photoAlt": "Wasgare Juned Abdul Azizd — Arts Teacher",
                    "placeholder": "",
                    "designation": "Arts Teacher — M.A., M.Phil., B.Ed.",
                    "qualifications": [
                        "Urdu"
                    ],
                    "badgeLabel": "Arts Faculty",
                    "badgeClass": "badge-arts",
                    "extraNote": ""
                },
                {
                    "id": "arts-3",
                    "name": "Arts Teacher 3",
                    "photo": "",
                    "photoAlt": "",
                    "placeholder": "A3",
                    "designation": "Lecturer — Arts Stream",
                    "qualifications": [
                        "[Subject & Qualification — To Be Added]"
                    ],
                    "badgeLabel": "Arts Faculty",
                    "badgeClass": "badge-arts",
                    "extraNote": ""
                }
            ]
        },
        {
            "id": "commerce-teaching-staff",
            "tabLabel": "Commerce Faculty",
            "streamTag": "Commerce Stream",
            "title": "Commerce Faculty",
            "badgeStyle": "commerce",
            "countSummary": "2 Teachers | 2 Male · 0 Female",
            "infoNoteHighlight": "",
            "infoNoteText": "",
            "members": [
                {
                    "id": "commerce-1",
                    "name": "Syed Husain Syed Ramjan",
                    "photo": "staff photographs/Sayyad-Hussain-SIR.jpg",
                    "photoAlt": "Syed Husain Syed Ramjan — Commerce Teacher",
                    "placeholder": "",
                    "designation": "Commerce Teacher — M.Com., M.A. (Economics), B.Ed.",
                    "qualifications": [
                        "Book Keeping & Accountancy (B.K.) • Economics (Eco.)"
                    ],
                    "badgeLabel": "Commerce Faculty",
                    "badgeClass": "badge-commerce",
                    "extraNote": ""
                },
                {
                    "id": "commerce-2",
                    "name": "Muchale Farooque Khwajabhai",
                    "photo": "staff photographs/Farooque-SIR.png",
                    "photoAlt": "Muchale Farooque Khwajabhai — Commerce Teacher",
                    "placeholder": "",
                    "designation": "Commerce Teacher — M.Com., B.Ed.",
                    "qualifications": [
                        "S.P. • O.C."
                    ],
                    "badgeLabel": "Commerce Faculty",
                    "badgeClass": "badge-commerce",
                    "extraNote": ""
                }
            ]
        },
        {
            "id": "science-teaching-staff",
            "tabLabel": "Science Faculty",
            "streamTag": "Science Stream",
            "title": "Science Faculty",
            "badgeStyle": "science",
            "countSummary": "7 Teachers | 5 Male · 2 Female",
            "infoNoteHighlight": "",
            "infoNoteText": "",
            "members": [
                {
                    "id": "science-1",
                    "name": "Fakhruddin Ali Ahmed",
                    "photo": "staff photographs/02-273x300(1).png",
                    "photoAlt": "Fakhruddin Ali Ahmed — Science Stream Teacher & Supervisor",
                    "placeholder": "",
                    "designation": "Science Stream Teacher & Supervisor",
                    "qualifications": [
                        "M.Sc. (Physics), M.Phil., B.Ed., P.G.D.H.R., Ph.D.",
                        "Physics"
                    ],
                    "badgeLabel": "Science Faculty",
                    "badgeClass": "badge-science",
                    "extraNote": ""
                },
                {
                    "id": "science-2",
                    "name": "Mohammed Rafi Ahmed Miran Shaikh",
                    "photo": "staff photographs/1-5-218x300.png",
                    "photoAlt": "Mohammed Rafi Ahmed Miran Shaikh — Science Teacher",
                    "placeholder": "",
                    "designation": "Science Teacher",
                    "qualifications": [
                        "M.Sc., B.Ed.",
                        "Mathematics"
                    ],
                    "badgeLabel": "Science Faculty",
                    "badgeClass": "badge-science",
                    "extraNote": ""
                },
                {
                    "id": "science-3",
                    "name": "Syed Tanzeel Ahmed S Azher Husain",
                    "photo": "staff photographs/1-4.png",
                    "photoAlt": "Syed Tanzeel Ahmed S Azher Husain — Science Teacher",
                    "placeholder": "",
                    "designation": "Science Teacher",
                    "qualifications": [
                        "M.Sc., B.Ed.",
                        "Chemistry"
                    ],
                    "badgeLabel": "Science Faculty",
                    "badgeClass": "badge-science",
                    "extraNote": ""
                },
                {
                    "id": "science-4",
                    "name": "Mohammad Shahezad Mohd. Yunus",
                    "photo": "staff photographs/1-8.png",
                    "photoAlt": "Mohammad Shahezad Mohd. Yunus — Science Teacher",
                    "placeholder": "",
                    "designation": "Science Teacher",
                    "qualifications": [
                        "M.Sc., B.Ed.",
                        "Biology"
                    ],
                    "badgeLabel": "Science Faculty",
                    "badgeClass": "badge-science",
                    "extraNote": ""
                },
                {
                    "id": "science-5",
                    "name": "Science Teacher 5",
                    "photo": "",
                    "photoAlt": "",
                    "placeholder": "S5",
                    "designation": "Lecturer — Science Stream",
                    "qualifications": [
                        "[Subject & Qualification — To Be Added]"
                    ],
                    "badgeLabel": "Science Faculty",
                    "badgeClass": "badge-science",
                    "extraNote": ""
                },
                {
                    "id": "science-6",
                    "name": "Science Teacher 6",
                    "photo": "",
                    "photoAlt": "",
                    "placeholder": "S6",
                    "designation": "Lecturer — Science Stream",
                    "qualifications": [
                        "[Subject & Qualification — To Be Added]"
                    ],
                    "badgeLabel": "Science Faculty",
                    "badgeClass": "badge-science",
                    "extraNote": ""
                },
                {
                    "id": "science-7",
                    "name": "Science Teacher 7",
                    "photo": "",
                    "photoAlt": "",
                    "placeholder": "S7",
                    "designation": "Lecturer — Science Stream",
                    "qualifications": [
                        "[Subject & Qualification — To Be Added]"
                    ],
                    "badgeLabel": "Science Faculty",
                    "badgeClass": "badge-science",
                    "extraNote": ""
                }
            ]
        },
        {
            "id": "common-subject-teachers",
            "tabLabel": "English Subject",
            "streamTag": "English Subject",
            "title": "English Subject",
            "badgeStyle": "english",
            "countSummary": "2 Teachers | 2 Male · 0 Female",
            "infoNoteHighlight": "English",
            "infoNoteText": "is taught as a compulsory subject across all three streams (Arts, Commerce & Science). These teachers are shared across all streams.",
            "members": [
                {
                    "id": "english-1",
                    "name": "Azhar Nawed M. Ismail",
                    "photo": "staff photographs/Azhar-Naved-SIR.png",
                    "photoAlt": "Azhar Nawed M. Ismail — English Teacher",
                    "placeholder": "",
                    "designation": "English Teacher — M.A., B.Ed.",
                    "qualifications": [
                        "English"
                    ],
                    "badgeLabel": "English Subject",
                    "badgeClass": "badge-english",
                    "extraNote": ""
                },
                {
                    "id": "english-2",
                    "name": "Ansari Sohel Idris",
                    "photo": "staff photographs/Ansari-Sohel-Idris.png",
                    "photoAlt": "Ansari Sohel Idris — English Teacher",
                    "placeholder": "",
                    "designation": "English Teacher — M.A., B.Ed.",
                    "qualifications": [
                        "English"
                    ],
                    "badgeLabel": "English Subject",
                    "badgeClass": "badge-english",
                    "extraNote": ""
                }
            ]
        },
        {
            "id": "it-teaching-staff",
            "tabLabel": "IT Faculty",
            "streamTag": "Information Technology",
            "title": "Information Technology Faculty",
            "badgeStyle": "it",
            "countSummary": "2 Teachers | 1 Male · 1 Female",
            "infoNoteHighlight": "Information Technology (IT)",
            "infoNoteText": "is taught to students of both the Commerce and Science streams. These teachers are shared across both streams and each appears only once in the directory.",
            "members": [
                {
                    "id": "it-1",
                    "name": "Abdulmajid Sharif Pathan",
                    "photo": "staff photographs/Abdulmajid-Sharif-Pathan.png",
                    "photoAlt": "Abdulmajid Sharif Pathan — IT Teacher",
                    "placeholder": "",
                    "designation": "IT Teacher — B.Sc., M.C.M.",
                    "qualifications": [
                        "Information Technology"
                    ],
                    "badgeLabel": "IT Faculty",
                    "badgeClass": "badge-it",
                    "extraNote": "📌 Teaching for Commerce & Science Streams"
                },
                {
                    "id": "it-2",
                    "name": "IT Teacher 2",
                    "photo": "",
                    "photoAlt": "",
                    "placeholder": "IT2",
                    "designation": "Lecturer — Information Technology",
                    "qualifications": [
                        "[Qualification — To Be Added]"
                    ],
                    "badgeLabel": "IT Faculty",
                    "badgeClass": "badge-it",
                    "extraNote": "📌 Teaching for Commerce & Science Streams"
                }
            ]
        }
    ],
    "supportStaff": {
        "id": "non-teaching-staff",
        "tabLabel": "Support Staff",
        "tag": "Administrative Wing",
        "title": "Administrative & Laboratory Support Personnel",
        "description": "Essential staff ensuring smooth administrative processing, laboratory setup, library management, and campus security.",
        "groups": [
            {
                "title": "Office & Accounts",
                "text": "[Head Clerk / Senior Clerk / Office Superintendent — To Be Added]"
            },
            {
                "title": "Laboratory & Library Support",
                "text": "[Science Laboratory Assistants, Library Attendants & Support Staff — To Be Added]"
            }
        ]
    }
};
