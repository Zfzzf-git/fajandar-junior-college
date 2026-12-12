/**
 * ============================================================================
 * FAJANDAR JUNIOR COLLEGE, VAHOOR — PAGE CONTENT DATA FILE
 * ============================================================================
 *
 * Centralizes page-specific content for:
 * - index.html (Hero section, 4 feature pill cards, bottom CTA banner)
 * - about.html (Institution overview, 4 pillars, Vision/Mission/Objectives,
 *               Principal's desk message)
 * - campus.html (Campus highlights, transit guide, verified campus geo-location)
 * - contact.html (College address card, quick info boxes, inquiry form copy)
 *
 * MANUAL EDITING GUIDE:
 * 1. Keep double quotes ("...") for all keys and string values.
 * 2. Do not remove structural keys; edit text values inside quotes.
 * 3. Save the file and refresh the corresponding page in your browser.
 *
 * NOTE: Also managed safely by the local Admin Dashboard (/admin/).
 * ============================================================================
 */

window.FAJANDAR_PAGES = {
    "home": {
        "hero": {
            "badge": "Welcome to",
            "titleLine1": "FAJANDAR",
            "titleLine2": "JUNIOR COLLEGE, VAHOOR",
            "subtitle": "Empowering Education, Character & Excellence in Vahoor",
            "description": "Fajandar Junior College, Vahoor, located in the scenic district of Raigad, Maharashtra, is dedicated to providing quality higher secondary education across Arts, Commerce, and Science streams.",
            "quickCtas": [
                {
                    "label": "Explore Academics →",
                    "href": "academics.html",
                    "buttonClass": "btn btn-primary"
                },
                {
                    "label": "About Our Institution",
                    "href": "about.html",
                    "buttonClass": "btn btn-secondary"
                },
                {
                    "label": "Admission Enquiry",
                    "href": "contact.html",
                    "buttonClass": "btn btn-secondary"
                }
            ],
            "streamCardItems": [
                {
                    "titlePrefix": "Arts",
                    "titleSuffix": "Stream",
                    "subtitle": "Class XI & XII",
                    "href": "academics.html#arts-stream",
                    "iconKey": "book"
                },
                {
                    "titlePrefix": "Commerce",
                    "titleSuffix": "Stream",
                    "subtitle": "Class XI & XII",
                    "href": "academics.html#commerce-stream",
                    "iconKey": "chart"
                },
                {
                    "titlePrefix": "Science",
                    "titleSuffix": "Stream",
                    "subtitle": "Class XI & XII",
                    "href": "academics.html#science-stream",
                    "iconKey": "flask"
                }
            ],
            "featurePills": [
                {
                    "iconKey": "graduation-cap",
                    "title": "Quality Education",
                    "description": "Focused on academic excellence and overall development."
                },
                {
                    "iconKey": "users",
                    "title": "Experienced Faculty",
                    "description": "Dedicated and qualified teaching staff."
                },
                {
                    "iconKey": "layout",
                    "title": "Modern Facilities",
                    "description": "Well-equipped classrooms, labs and library."
                },
                {
                    "iconKey": "shield",
                    "title": "Safe & Supportive",
                    "description": "A secure and encouraging environment for every student."
                }
            ]
        },
        "ctaBanner": {
            "title": "Begin Your Junior College Journey at Fajandar",
            "description": "Admissions open for Class XI (Arts, Commerce, and Science). Visit our campus in Vahoor or contact our admissions office for details.",
            "primaryButton": {
                "label": "Enquire Now →",
                "href": "contact.html"
            },
            "secondaryButton": {
                "label": "Review Fee Structure",
                "href": "fees.html"
            }
        }
    },
    "about": {
        "pageHeader": {
            "breadcrumb": "About College",
            "title": "About Fajandar Junior College",
            "subtitle": "A heritage of academic dedication, social upliftment, and comprehensive secondary education in Raigad."
        },
        "institution": {
            "title": "Our Institution",
            "paragraphs": [
                "Fajandar Junior College, Vahoor, is situated in the scenic and culturally rich district of Raigad, Maharashtra. Established to serve the youth of Vahoor and neighboring regions, the college provides comprehensive Higher Secondary Certificate (HSC) education across Arts, Commerce, and Science streams.",
                "Our educational framework emphasizes academic sincerity, character formation, moral discipline, and intellectual curiosity. We foster an inclusive atmosphere where every student receives equitable guidance regardless of background or choice of stream."
            ],
            "buttonLabel": "Read More →",
            "buttonHref": "#vision-mission",
            "bannerBadge": "Established for a Brighter Future"
        },
        "pillars": [
            {
                "iconKey": "book",
                "title": "Arts, Commerce & Science",
                "description": "Three major streams with dedicated academic curricula."
            },
            {
                "iconKey": "plus-circle",
                "title": "Student-Centric Approach",
                "description": "Holistic development, intellectual care and individual attention."
            },
            {
                "iconKey": "users",
                "title": "Community Focus",
                "description": "Serving Vahoor & nearby rural/suburban areas of Raigad."
            },
            {
                "iconKey": "graduation-cap",
                "title": "Academic Excellence",
                "description": "Committed to quality education and board exam distinction."
            }
        ],
        "visionMission": {
            "title": "Vision, Mission & Objectives",
            "subtitle": "Guiding principles shaping the future of our students and community",
            "cards": [
                {
                    "id": "vision",
                    "iconKey": "target",
                    "title": "Our Vision",
                    "placeholderTag": "[College Vision Statement — To Be Added]",
                    "paragraph": "To emerge as a prominent center of educational learning in Raigad district that enlightens students with academic proficiency, ethical values, and social responsibility.",
                    "bullets": []
                },
                {
                    "id": "mission",
                    "iconKey": "shield",
                    "title": "Our Mission",
                    "placeholderTag": "[College Mission Statement — To Be Added]",
                    "paragraph": "",
                    "bullets": [
                        "Provide accessible and high-standard education in Arts, Commerce, and Science.",
                        "Foster critical reasoning and scientific temperament among youth.",
                        "Equip learners with knowledge for higher studies and careers."
                    ]
                },
                {
                    "id": "objectives",
                    "iconKey": "star",
                    "title": "Institutional Objectives",
                    "placeholderTag": "[Objectives & Goals — To Be Added]",
                    "paragraph": "",
                    "bullets": [
                        "Deliver thorough coverage of state board curricula.",
                        "Maintain modern, safe laboratories and library.",
                        "Support extracurricular, sports, and cultural growth."
                    ]
                }
            ]
        },
        "principalMessage": {
            "avatarInitial": "P",
            "tag": "Principal's Desk",
            "name": "[Principal Name — To Be Added]",
            "roleLine": "Principal, Fajandar Junior College, Vahoor • [Qualifications: To Be Added]",
            "quotePlaceholder": "[Principal's Official Message — To Be Added]",
            "quoteText": "Higher secondary education represents the pivotal juncture where ambitions crystallize into careers. At Fajandar Junior College, we are resolute in our mission to guide every learner in Arts, Commerce, and Science with equal care, uncompromising discipline, and genuine mentorship."
        }
    },
    "campus": {
        "pageHeader": {
            "breadcrumb": "Campus & Location",
            "title": "Campus & Location Overview",
            "subtitle": "Situated in the tranquil, scenic landscape of Vahoor in the Raigad district of Maharashtra."
        },
        "highlights": [
            {
                "iconKey": "map-pin",
                "title": "Serene Vahoor Setting",
                "description": "Nestled amidst natural greenery away from urban noise, providing an idyllic and focused learning environment for students."
            },
            {
                "iconKey": "bus",
                "title": "Regional Accessibility",
                "description": "Conveniently reachable from Vahoor town center and adjacent villages via state transport bus routes and local transit."
            },
            {
                "iconKey": "shield",
                "title": "Safe & Secure Campus",
                "description": "A disciplined and supportive campus with modern safeguards, purified drinking water, and hygienic facilities."
            }
        ],
        "transit": {
            "tag": "Transit & Commute",
            "title": "How to Reach Fajandar Junior College",
            "options": [
                {
                    "title": "By State Transport (MSRTC Bus)",
                    "description": "Regular MSRTC state transport buses connect Vahoor with major bus depots in Raigad district. Student bus concessions (ST passes) are supported."
                },
                {
                    "title": "By Road & Private Transit",
                    "description": "Accessible via all-weather district roads with clear signage leading to the college main gate. Ample parking for bicycles and two-wheelers."
                }
            ]
        },
        "mapSection": {
            "tag": "Campus Geo Location",
            "title": "Find Our Campus",
            "subtitle": "Situated in the tranquil, scenic landscape of Vahoor, Mahad. Plan your visit or navigate directly with step-by-step directions.",
            "badgeLabel": "Verified College Location",
            "institutionName": "Fajandar High School & Junior College",
            "fullAddress": "Fajandar High School & Junior College, 39VF+RWF, Vahoor, Tal. Mahad, District Raigad, Maharashtra, India",
            "details": [
                {
                    "label": "College Name",
                    "value": "Fajandar High School & Junior College",
                    "valueClass": ""
                },
                {
                    "label": "Complete Address",
                    "value": "Fajandar High School & Junior College, 39VF+RWF, Vahoor, Tal. Mahad, District Raigad, Maharashtra, India",
                    "valueClass": ""
                },
                {
                    "label": "Village",
                    "value": "Vahoor",
                    "valueClass": ""
                },
                {
                    "label": "Taluka",
                    "value": "Mahad",
                    "valueClass": ""
                },
                {
                    "label": "District",
                    "value": "Raigad",
                    "valueClass": ""
                },
                {
                    "label": "State",
                    "value": "Maharashtra",
                    "valueClass": ""
                },
                {
                    "label": "PIN Code",
                    "value": "402102",
                    "valueClass": "highlight-pin"
                },
                {
                    "label": "Google Plus Code",
                    "value": "39VF+RWF, Vahoor",
                    "valueClass": "plus-code"
                }
            ],
            "directionsUrl": "https://www.google.com/maps/dir/?api=1&destination=Fajandar+High+School+%26+Junior+College,+39VF%2BRWF,+Vahoor,+Tal.+Mahad,+District+Raigad,+Maharashtra,+India",
            "directionsLabel": "Get Directions",
            "secondaryButtonLabel": "Contact Admissions Desk →",
            "secondaryButtonHref": "contact.html",
            "mapStatusLabel": "Interactive Campus Map",
            "embedUrl": "https://maps.google.com/maps?q=Fajandar+High+School+%26+Junior+College,+39VF%2BRWF,+Vahoor,+Tal.+Mahad,+District+Raigad,+Maharashtra,+India&t=&z=15&ie=UTF8&iwloc=&output=embed",
            "mapTip": "Tip: Use map controls to zoom and pan. Click 'Get Directions' to open turn-by-turn navigation in Google Maps."
        }
    },
    "contact": {
        "pageHeader": {
            "breadcrumb": "Contact Us",
            "title": "Get in Touch",
            "subtitle": "We are here to help. Feel free to reach out for any enquiries."
        },
        "addressCard": {
            "heading": "College Address",
            "collegeName": "Fajandar Junior College, Vahoor",
            "locationLine": "Location: Vahoor",
            "talukaLine": "Taluka: [To Be Added]",
            "districtLine": "District: Raigad",
            "stateLine": "State: Maharashtra",
            "countryLine": "Country: India",
            "postalNote": "[Detailed Postal Address & PIN Code — To Be Added]"
        },
        "quickInfoBoxes": [
            {
                "key": "phone",
                "title": "Phone",
                "value": "[To Be Added]"
            },
            {
                "key": "email",
                "title": "Email",
                "value": "[To Be Added]"
            },
            {
                "key": "timing",
                "title": "College Timing",
                "value": "[To Be Added]"
            }
        ],
        "formSection": {
            "heading": "Send Us a Message",
            "submitLabel": "Send Message →"
        }
    }
};
