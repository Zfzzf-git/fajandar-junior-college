/**
 * FAJANDAR JUNIOR COLLEGE, VAHOOR
 * Educational Videos Data Registry (3-Stream Structure)
 *
 * Structure:
 * - Exactly 3 main streams: Arts, Commerce, Science.
 * - Each stream contains its 6 Class XII subjects (18 subject entries total).
 * - Repeated subjects (English, Economics, Information Technology) appear
 *   independently inside each applicable stream.
 *
 * HOW TO UPDATE OR EXPAND IN THE FUTURE:
 * 1. To add a real video for any subject:
 *    - Fill in `teacherName`, `title`, and `youtubeUrl` inside that subject's `videos[0]` entry.
 *    - Supported URL formats: youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/..., youtube.com/live/..., youtube.com/embed/...
 *    - Leave `youtubeUrl` as "" if a video is not uploaded yet (placeholders never expose broken links).
 * 2. To add more lectures or additional teacher entries for a subject:
 *    - Add another `{ id, classLevel, teacherName, title, youtubeUrl }` object inside that subject's `videos` array.
 * 3. To add Class XI subjects/lectures later:
 *    - Set `classLevel: "Class XI"` on new video or subject entries.
 *    - The page automatically reveals a Class filter bar once more than one class level is present.
 */

(function (global) {
    'use strict';

    global.FAJANDAR_VIDEO_STREAMS = [
        {
            id: 'arts',
            label: 'Arts',
            fullLabel: 'Arts Stream',
            tagline: 'Humanities, Languages & Social Sciences',
            subjects: [
                {
                    id: 'arts-history',
                    subject: 'History',
                    classLevel: 'Class XII',
                    searchAliases: [],
                    videos: [
                        {
                            id: 'xii-arts-history-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'arts-economics',
                    subject: 'Economics',
                    classLevel: 'Class XII',
                    searchAliases: ['Eco'],
                    videos: [
                        {
                            id: 'xii-arts-economics-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'arts-political-science',
                    subject: 'Political Science',
                    classLevel: 'Class XII',
                    searchAliases: ['Pol Sci', 'Politics'],
                    videos: [
                        {
                            id: 'xii-arts-political-science-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'arts-urdu',
                    subject: 'Urdu',
                    classLevel: 'Class XII',
                    searchAliases: [],
                    videos: [
                        {
                            id: 'xii-arts-urdu-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'arts-english',
                    subject: 'English',
                    classLevel: 'Class XII',
                    searchAliases: ['Compulsory English', 'Yuvakbharati'],
                    videos: [
                        {
                            id: 'xii-arts-english-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'arts-sociology',
                    subject: 'Sociology',
                    classLevel: 'Class XII',
                    searchAliases: ['Socio'],
                    videos: [
                        {
                            id: 'xii-arts-sociology-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                }
            ]
        },
        {
            id: 'commerce',
            label: 'Commerce',
            fullLabel: 'Commerce Stream',
            tagline: 'Accountancy, Economics, Secretarial Practice & Management',
            subjects: [
                {
                    id: 'commerce-book-keeping-accountancy',
                    subject: 'Book Keeping & Accountancy',
                    classLevel: 'Class XII',
                    searchAliases: ['BK', 'B.K.', 'Accountancy', 'Accounts'],
                    videos: [
                        {
                            id: 'xii-commerce-bk-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'commerce-economics',
                    subject: 'Economics',
                    classLevel: 'Class XII',
                    searchAliases: ['Eco'],
                    videos: [
                        {
                            id: 'xii-commerce-economics-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'commerce-secretarial-practice',
                    subject: 'Secretarial Practice',
                    classLevel: 'Class XII',
                    searchAliases: ['SP', 'S.P.'],
                    videos: [
                        {
                            id: 'xii-commerce-sp-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'commerce-organization-of-commerce-management',
                    subject: 'Organization of Commerce & Management',
                    classLevel: 'Class XII',
                    searchAliases: ['OC', 'OCM', 'O.C.', 'O.C.M.'],
                    videos: [
                        {
                            id: 'xii-commerce-ocm-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'commerce-english',
                    subject: 'English',
                    classLevel: 'Class XII',
                    searchAliases: ['Compulsory English', 'Yuvakbharati'],
                    videos: [
                        {
                            id: 'xii-commerce-english-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'commerce-information-technology',
                    subject: 'Information Technology',
                    classLevel: 'Class XII',
                    searchAliases: ['IT', 'I.T.', 'Computer'],
                    videos: [
                        {
                            id: 'xii-commerce-it-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                }
            ]
        },
        {
            id: 'science',
            label: 'Science',
            fullLabel: 'Science Stream',
            tagline: 'Mathematics, Information Technology & Core Sciences',
            subjects: [
                {
                    id: 'science-mathematics',
                    subject: 'Mathematics',
                    classLevel: 'Class XII',
                    searchAliases: ['Maths', 'Math', 'Mathematics & Statistics'],
                    videos: [
                        {
                            id: 'xii-science-mathematics-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'science-information-technology',
                    subject: 'Information Technology',
                    classLevel: 'Class XII',
                    searchAliases: ['IT', 'I.T.', 'Computer'],
                    videos: [
                        {
                            id: 'xii-science-it-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'science-english',
                    subject: 'English',
                    classLevel: 'Class XII',
                    searchAliases: ['Compulsory English', 'Yuvakbharati'],
                    videos: [
                        {
                            id: 'xii-science-english-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'science-biology',
                    subject: 'Biology',
                    classLevel: 'Class XII',
                    searchAliases: ['Bio'],
                    videos: [
                        {
                            id: 'xii-science-biology-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'science-physics',
                    subject: 'Physics',
                    classLevel: 'Class XII',
                    searchAliases: ['Phy'],
                    videos: [
                        {
                            id: 'xii-science-physics-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                },
                {
                    id: 'science-chemistry',
                    subject: 'Chemistry',
                    classLevel: 'Class XII',
                    searchAliases: ['Chem'],
                    videos: [
                        {
                            id: 'xii-science-chemistry-01',
                            classLevel: 'Class XII',
                            teacherName: '',
                            title: '',
                            youtubeUrl: ''
                        }
                    ]
                }
            ]
        }
    ];
})(window);
