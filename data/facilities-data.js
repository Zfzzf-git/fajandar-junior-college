/**
 * ============================================================================
 * FAJANDAR JUNIOR COLLEGE, VAHOOR — FACILITIES DATA FILE
 * ============================================================================
 *
 * Powers the "Campus Facilities at a Glance" 4-card summary on index.html
 * and the 8-card overview + detailed specifications on facilities.html.
 *
 * MANUAL EDITING GUIDE:
 * 1. Keep double quotes ("...") for all keys and string values.
 * 2. "showOnHome: true" marks the cards displayed on index.html (4 cards).
 * 3. Keep "iconKey" values matching the built-in SVG icon map.
 *
 * NOTE: Also managed safely by the local Admin Dashboard (/admin/).
 * ============================================================================
 */

window.FAJANDAR_FACILITIES = {
    "pageHeader": {
        "breadcrumb": "Facilities",
        "title": "Campus Facilities Overview",
        "subtitle": "Infrastructure designed to support quality teaching and learning."
    },
    "homeSection": {
        "title": "Campus Facilities at a Glance",
        "subtitle": "Modern infrastructure designed to support quality learning and student welfare",
        "ctaLabel": "View All Campus Facilities →",
        "ctaHref": "facilities.html"
    },
    "summaryCards": [
        {
            "id": "facility-classrooms",
            "iconKey": "classrooms",
            "showOnHome": true,
            "homeTitle": "Spacious Classrooms",
            "homeDescription": "Well-ventilated classrooms with comfortable student seating.",
            "title": "Spacious Classrooms",
            "description": "Well-ventilated classrooms with comfortable seating."
        },
        {
            "id": "facility-labs",
            "iconKey": "science-labs",
            "showOnHome": true,
            "homeTitle": "Science Laboratories",
            "homeDescription": "Dedicated practical apparatus for Physics, Chemistry and Biology.",
            "title": "Science Laboratories",
            "description": "Dedicated practical apparatus for Physics, Chemistry and Biology."
        },
        {
            "id": "facility-library",
            "iconKey": "library",
            "showOnHome": true,
            "homeTitle": "College Library",
            "homeDescription": "Collection of academic textbooks and reference materials.",
            "title": "College Library",
            "description": "Collection of academic textbooks and reference materials."
        },
        {
            "id": "facility-computer",
            "iconKey": "computer",
            "showOnHome": true,
            "homeTitle": "Computer Facilities",
            "homeDescription": "Computer lab infrastructure and digital learning facilities.",
            "title": "Computer & Digital",
            "description": "Computer lab infrastructure and digital learning facilities."
        },
        {
            "id": "facility-sports",
            "iconKey": "sports",
            "showOnHome": false,
            "homeTitle": "Sports & Recreation",
            "homeDescription": "Playground and sports equipment for outdoor and indoor activities.",
            "title": "Sports & Recreation",
            "description": "Playground and sports equipment for outdoor and indoor activities."
        },
        {
            "id": "facility-transport",
            "iconKey": "transport",
            "showOnHome": false,
            "homeTitle": "Transport & Amenities",
            "homeDescription": "Bus transit assistance, purified drinking water and hygienic sanitation.",
            "title": "Transport & Amenities",
            "description": "Bus transit assistance, purified drinking water and hygienic sanitation."
        },
        {
            "id": "facility-common-room",
            "iconKey": "common-room",
            "showOnHome": false,
            "homeTitle": "Common Room",
            "homeDescription": "Comfortable space for students to relax, collaborate and interact.",
            "title": "Common Room",
            "description": "Comfortable space for students to relax, collaborate and interact."
        },
        {
            "id": "facility-cultural",
            "iconKey": "cultural",
            "showOnHome": false,
            "homeTitle": "Cultural Activities",
            "homeDescription": "Support for cultural programs, debates and annual exhibitions.",
            "title": "Cultural Activities",
            "description": "Support for cultural programs, debates and annual exhibitions."
        }
    ],
    "detailCards": [
        {
            "id": "classrooms-facility",
            "tag": "Academic Infrastructure",
            "tagClass": "",
            "title": "Classrooms & Lecture Halls",
            "placeholderNote": "[Classroom Capacity, Count, & Seating Details — To Be Added]",
            "description": "The college provides spacious, well-lit, and ventilated lecture halls equipped with comfortable seating, clear writing boards, and educational aids. Each classroom is arranged to facilitate focused teacher-student engagement."
        },
        {
            "id": "science-laboratories",
            "tag": "Practical Science Infrastructure",
            "tagClass": "badge-science",
            "title": "Science Laboratories (Physics, Chemistry & Biology)",
            "placeholderNote": "[Laboratory Equipment Inventory & Safety Accreditations — To Be Added]",
            "description": "Well-maintained practical laboratories stocked with apparatus, reagents, microscopes, and safety measures enabling students to carry out Maharashtra Board practical experiments effectively."
        },
        {
            "id": "library-facility",
            "tag": "Learning Resource Center",
            "tagClass": "",
            "title": "College Library & Reading Room",
            "placeholderNote": "[Library Book Volume, Journals & Seating Capacity — To Be Added]",
            "description": "Stocked with curriculum textbooks, reference guides, periodicals, and past exam question papers, complemented by a quiet reading room for individual study."
        }
    ]
};
