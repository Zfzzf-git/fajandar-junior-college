/**
 * ============================================================================
 * FAJANDAR JUNIOR COLLEGE, VAHOOR — GALLERY DATA FILE
 * ============================================================================
 *
 * Powers gallery.html (category filter tabs and gallery photo/moment cards).
 *
 * MANUAL EDITING GUIDE:
 * 1. Keep double quotes ("...") for all keys and string values.
 * 2. To attach a real image from the "Photographs/" folder, set "image" to
 *    e.g. "Photographs/photo-name.png" and keep "iconKey" as fallback.
 * 3. Category keys: "science", "academic", "cultural", "sports".
 *
 * NOTE: Also managed safely by the local Admin Dashboard (/admin/).
 * ============================================================================
 */

window.FAJANDAR_GALLERY = {
    "pageHeader": {
        "breadcrumb": "Gallery",
        "title": "College Life & Campus Gallery",
        "subtitle": "Moments of learning, scientific discovery, cultural celebration, and athletic sportsmanship."
    },
    "categories": [
        {
            "key": "all",
            "label": "All Moments"
        },
        {
            "key": "science",
            "label": "Science Exhibition"
        },
        {
            "key": "academic",
            "label": "Classroom & Labs"
        },
        {
            "key": "cultural",
            "label": "Cultural & Annual Day"
        },
        {
            "key": "sports",
            "label": "Sports & Athletics"
        }
    ],
    "items": [
        {
            "id": "gallery-1",
            "category": "science",
            "iconKey": "science-flask",
            "image": "",
            "imageAlt": "",
            "title": "Annual Science Exhibition",
            "caption": "Students demonstrating working science models and experiments."
        },
        {
            "id": "gallery-2",
            "category": "academic",
            "iconKey": "classroom",
            "image": "",
            "imageAlt": "",
            "title": "Interactive Lecture Sessions",
            "caption": "Engaged learning across Arts, Commerce, and Science divisions."
        },
        {
            "id": "gallery-3",
            "category": "cultural",
            "iconKey": "star",
            "image": "",
            "imageAlt": "",
            "title": "Annual Cultural Program",
            "caption": "Celebrations celebrating Maharashtra's rich cultural heritage."
        },
        {
            "id": "gallery-4",
            "category": "science",
            "iconKey": "labs",
            "image": "",
            "imageAlt": "",
            "title": "Physics & Chemistry Practicals",
            "caption": "Hands-on experimental verification in state-of-the-art labs."
        },
        {
            "id": "gallery-5",
            "category": "sports",
            "iconKey": "sports",
            "image": "",
            "imageAlt": "",
            "title": "Annual Sports Meet",
            "caption": "Athletics, cricket, volleyball, and outdoor games competition."
        },
        {
            "id": "gallery-6",
            "category": "academic",
            "iconKey": "library",
            "image": "",
            "imageAlt": "",
            "title": "Library & Reading Room",
            "caption": "Students utilizing academic reference books and study space."
        }
    ]
};
