/**
 * ============================================================================
 * FAJANDAR JUNIOR COLLEGE, VAHOOR — FEE STRUCTURE DATA FILE
 * ============================================================================
 *
 * Powers fees.html (3 stream summary cards, standard annual fee breakdown
 * table, and scholarships/concessions & installment information).
 *
 * MANUAL EDITING GUIDE:
 * 1. Keep double quotes ("...") for all keys and string values.
 * 2. Update "amount" in summaryCards or cell values in tableSection.rows.
 * 3. Save the file and refresh fees.html in your browser.
 *
 * NOTE: Also managed safely by the local Admin Dashboard (/admin/).
 * ============================================================================
 */

window.FAJANDAR_FEES = {
    "pageHeader": {
        "breadcrumb": "Fee Structure",
        "title": "Official Fee Structure",
        "subtitle": "Standardized higher secondary educational fee schedule prescribed under Maharashtra State Board norms."
    },
    "summaryCards": [
        {
            "id": "arts-summary",
            "stream": "Arts Stream",
            "classLabel": "Class XI & XII",
            "badgeClass": "badge-arts",
            "amount": "[Fee — To Be Added]",
            "description": "Covers tuition, library, examination, and student welfare activities.",
            "buttonLabel": "View Particulars →",
            "buttonHref": "#arts-fees",
            "buttonClass": "btn-outline",
            "highlight": false
        },
        {
            "id": "commerce-summary",
            "stream": "Commerce Stream",
            "classLabel": "Class XI & XII",
            "badgeClass": "badge-commerce",
            "amount": "[Fee — To Be Added]",
            "description": "Covers tuition, accountancy practicals, library, and examination fees.",
            "buttonLabel": "View Particulars →",
            "buttonHref": "#commerce-fees",
            "buttonClass": "btn-primary",
            "highlight": true
        },
        {
            "id": "science-summary",
            "stream": "Science Stream",
            "classLabel": "Class XI & XII",
            "badgeClass": "badge-science",
            "amount": "[Fee — To Be Added]",
            "description": "Includes specialized practical physics, chemistry & biology laboratory fees.",
            "buttonLabel": "View Particulars →",
            "buttonHref": "#science-fees",
            "buttonClass": "btn-outline",
            "highlight": false
        }
    ],
    "tableSection": {
        "id": "arts-fees",
        "tag": "Schedule of Fees",
        "title": "Standard Annual Fee Breakdown",
        "columns": [
            "Fee Component",
            "Arts (XI & XII)",
            "Commerce (XI & XII)",
            "Science (XI & XII)",
            "Billing Frequency"
        ],
        "rows": [
            {
                "component": "Admission Processing Fee",
                "arts": "[To Be Added]",
                "commerce": "[To Be Added]",
                "science": "[To Be Added]",
                "frequency": "One-time upon admission"
            },
            {
                "component": "Tuition Fee",
                "arts": "[To Be Added]",
                "commerce": "[To Be Added]",
                "science": "[To Be Added]",
                "frequency": "Term-wise / Annual"
            },
            {
                "component": "Laboratory & Practicals Fee",
                "arts": "-",
                "commerce": "[Optional IT fee]",
                "science": "[Applicable]",
                "frequency": "Annual"
            },
            {
                "component": "Library & Reading Room",
                "arts": "[To Be Added]",
                "commerce": "[To Be Added]",
                "science": "[To Be Added]",
                "frequency": "Annual"
            },
            {
                "component": "Sports, Gymkhana & Welfare",
                "arts": "[To Be Added]",
                "commerce": "[To Be Added]",
                "science": "[To Be Added]",
                "frequency": "Annual"
            },
            {
                "component": "Board Examination Fee",
                "arts": "[As per Board]",
                "commerce": "[As per Board]",
                "science": "[As per Board]",
                "frequency": "As notified by MSBSHSE"
            }
        ]
    },
    "assistanceSection": {
        "tag": "Financial Assistance",
        "title": "Scholarships, Concessions & Installments",
        "cards": [
            {
                "title": "Government Schemes (MahaDBT)",
                "description": "Eligible students belonging to reserved categories, economically backward sections (EBC), and girl students can avail government freeships & scholarship schemes as per Maharashtra State guidelines."
            },
            {
                "title": "Installment Facility",
                "description": "The college administration provides structured term installment facilities upon application to ensure no deserving student is hindered by financial difficulties."
            }
        ]
    }
};
