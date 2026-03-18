module.exports = [
"[project]/src/data/resources.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "resources",
    ()=>resources
]);
const resources = [
    // CLASSES & ACTIVITIES
    {
        id: 'old-town-school',
        name: 'Old Town School of Folk Music',
        category: 'classes-activities',
        description: 'The gold standard for kids music education in Chicago. Offers Music Together for babies through preschool, plus guitar, violin, and more for older kids. Multiple Lincoln Square and Lakeview locations.',
        address: '4544 N Lincoln Ave, Chicago, IL 60625',
        neighborhood: 'Lincoln Square',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool',
            'school-age'
        ],
        website: 'https://www.oldtownschool.org',
        phone: '773-728-6000',
        tags: [
            'music',
            'classes',
            'multi-age',
            'drop-in'
        ],
        featured: true
    },
    {
        id: 'bubbles-academy',
        name: 'Bubbles Academy',
        category: 'classes-activities',
        description: 'Chicago\'s beloved play-based learning center. Known for sensory play, drop-in classes, birthday parties, and a beautiful, thoughtfully designed space. Parents love it as much as kids do.',
        address: '1935 S Halsted St, Chicago, IL 60608',
        neighborhood: 'Pilsen / South Loop',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool'
        ],
        website: 'https://www.bubblesacademy.com',
        phone: '312-291-9642',
        tags: [
            'sensory',
            'play',
            'classes',
            'birthday-parties',
            'drop-in'
        ],
        featured: true
    },
    {
        id: 'my-gym-lakeview',
        name: 'My Gym Lakeview',
        category: 'classes-activities',
        description: 'Structured gymnastics, dance, and movement classes for kids from 6 weeks through 13 years. Great intro to physical activity in a very nurturing environment.',
        address: '3330 N Clark St, Chicago, IL 60657',
        neighborhood: 'Lakeview',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool',
            'school-age'
        ],
        website: 'https://www.mygym.com/lakeview',
        phone: '773-348-3330',
        tags: [
            'gymnastics',
            'movement',
            'classes'
        ],
        featured: true
    },
    {
        id: 'lincoln-park-cultural-center',
        name: 'Lincoln Park Cultural Center',
        category: 'classes-activities',
        description: 'City-run cultural center offering affordable art, dance, and movement classes for toddlers and kids. Fantastic value — most classes are $15 or under.',
        address: '2045 N Lincoln Park West, Chicago, IL 60614',
        neighborhood: 'Lincoln Park',
        ageRanges: [
            'toddler',
            'preschool',
            'school-age'
        ],
        phone: '312-742-7726',
        tags: [
            'arts',
            'dance',
            'affordable',
            'city-program'
        ]
    },
    {
        id: 'shining-stars',
        name: 'Shining Stars Gymnastics',
        category: 'classes-activities',
        description: 'A neighborhood institution for toddler and preschool gymnastics. Smaller class sizes, excellent coaches, and a welcoming atmosphere. Open gym sessions available on weekends.',
        address: '3030 N Ashland Ave, Chicago, IL 60657',
        neighborhood: 'Lakeview',
        ageRanges: [
            'toddler',
            'preschool',
            'school-age'
        ],
        phone: '773-525-5885',
        tags: [
            'gymnastics',
            'open-gym',
            'birthday-parties'
        ]
    },
    // BIRTHDAY VENUES
    {
        id: 'bubbles-birthday',
        name: 'Bubbles Academy Birthday Parties',
        category: 'birthday-venues',
        description: 'Full-service birthday parties in a dreamy, Instagram-worthy space. They handle setup, cleanup, and activities. Book 6–8 weeks in advance — these fill up fast.',
        address: '1935 S Halsted St, Chicago, IL 60608',
        neighborhood: 'Pilsen',
        ageRanges: [
            'toddler',
            'preschool'
        ],
        website: 'https://www.bubblesacademy.com/birthday-parties',
        tags: [
            'birthday',
            'party',
            'all-inclusive',
            'sensory'
        ],
        featured: true
    },
    {
        id: 'chicago-childrens-museum',
        name: 'Chicago Children\'s Museum',
        category: 'birthday-venues',
        description: 'Birthday parties inside one of Chicago\'s best children\'s museums. Packages include admission for all guests, a private party room, and a host. A bit of a drive but worth the wow factor.',
        address: '700 E Grand Ave, Chicago, IL 60611',
        neighborhood: 'Navy Pier',
        ageRanges: [
            'toddler',
            'preschool',
            'school-age'
        ],
        website: 'https://www.chicagochildrensmuseum.org',
        phone: '312-527-1000',
        tags: [
            'birthday',
            'museum',
            'navy-pier',
            'all-inclusive'
        ],
        featured: true
    },
    {
        id: 'shining-stars-birthday',
        name: 'Shining Stars Gymnastics Parties',
        category: 'birthday-venues',
        description: 'Gymnastics birthday parties for toddlers and preschoolers. Kids bounce, tumble, and play while you relax. Party room included. Great for a group of 10–20 kids.',
        address: '3030 N Ashland Ave, Chicago, IL 60657',
        neighborhood: 'Lakeview',
        ageRanges: [
            'toddler',
            'preschool',
            'school-age'
        ],
        phone: '773-525-5885',
        tags: [
            'birthday',
            'gymnastics',
            'active'
        ]
    },
    // PEDIATRICIANS & HEALTH
    {
        id: 'lurie-childrens',
        name: 'Ann & Robert H. Lurie Children\'s Hospital',
        category: 'pediatricians-health',
        description: 'The top pediatric hospital in the Midwest and consistently ranked nationally. Multiple outpatient locations across the North Side. When in doubt, Lurie\'s.',
        address: '225 E Chicago Ave, Chicago, IL 60611',
        neighborhood: 'Streeterville',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool',
            'school-age',
            'all-ages'
        ],
        website: 'https://www.luriechildrens.org',
        phone: '312-227-4000',
        tags: [
            'hospital',
            'specialists',
            'emergency',
            'top-rated'
        ],
        featured: true
    },
    {
        id: 'northwestern-pediatrics',
        name: 'Northwestern Medicine Pediatrics',
        category: 'pediatricians-health',
        description: 'Several North Side locations with excellent pediatricians. Takes most major insurance. Online scheduling available. Lincoln Park and Lakeview offices are very convenient.',
        address: '680 N Lake Shore Dr, Chicago, IL 60611',
        neighborhood: 'Streeterville / Lincoln Park',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool',
            'school-age',
            'all-ages'
        ],
        website: 'https://www.nm.org',
        phone: '312-926-2000',
        tags: [
            'pediatrics',
            'primary-care',
            'multiple-locations'
        ],
        featured: true
    },
    {
        id: 'pediatric-associates-lakeview',
        name: 'Pediatric Associates of Lakeview',
        category: 'pediatricians-health',
        description: 'Well-loved local pediatric practice right in the neighborhood. Known for attentive doctors who don\'t rush appointments. Small practice feel with big quality.',
        address: '3000 N Halsted St, Chicago, IL 60657',
        neighborhood: 'Lakeview',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool',
            'school-age',
            'all-ages'
        ],
        phone: '773-296-6660',
        tags: [
            'pediatrics',
            'local',
            'primary-care',
            'newborns'
        ]
    },
    // PLAYGROUNDS & PARKS
    {
        id: 'oz-park',
        name: 'Oz Park',
        category: 'playgrounds-parks',
        description: 'The most charming playground in Lincoln Park, themed around The Wizard of Oz. Statues of Dorothy, Toto, and friends throughout. Great play structure, sandbox area, and beautiful green space.',
        address: '2021 N Burling St, Chicago, IL 60614',
        neighborhood: 'Lincoln Park',
        ageRanges: [
            'toddler',
            'preschool',
            'school-age',
            'all-ages'
        ],
        tags: [
            'playground',
            'park',
            'wizard-of-oz',
            'iconic',
            'sandbox'
        ],
        featured: true
    },
    {
        id: 'jonquil-park',
        name: 'Jonquil Park',
        category: 'playgrounds-parks',
        description: 'A true hidden gem in Wrigleyville. Shaded playground with a lovely tot area, spray pad in summer, and a fenced-in field for running. Less crowded than Oz Park on weekends.',
        address: '1025 W Wrightwood Ave, Chicago, IL 60614',
        neighborhood: 'Wrigleyville',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool',
            'school-age',
            'all-ages'
        ],
        tags: [
            'playground',
            'spray-pad',
            'fenced',
            'shaded',
            'hidden-gem'
        ],
        featured: true
    },
    {
        id: 'diversey-harbor',
        name: 'Diversey Harbor & Lakefront',
        category: 'playgrounds-parks',
        description: 'Head to the lakefront at Diversey for a playground, sailboat harbor views, walking paths, and summer beach access. Pack a picnic and spend the whole morning.',
        address: '2601 N Cannon Dr, Chicago, IL 60614',
        neighborhood: 'Lincoln Park',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool',
            'school-age',
            'all-ages'
        ],
        tags: [
            'lakefront',
            'park',
            'playground',
            'beach',
            'walking-path'
        ]
    },
    // BABY GEAR & SHOPPING
    {
        id: 'target-elston',
        name: 'Target on Elston',
        category: 'baby-gear',
        description: 'The most fully stocked Target on the North Side for baby and kids items. Large baby gear section, clothing through toddler sizes, and a full grocery section for the inevitable post-park snack run.',
        address: '2656 N Elston Ave, Chicago, IL 60647',
        neighborhood: 'Bucktown',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool',
            'school-age',
            'all-ages'
        ],
        website: 'https://www.target.com',
        tags: [
            'shopping',
            'baby-gear',
            'essentials',
            'drive-up'
        ],
        featured: true
    },
    {
        id: 'pigeon-poodle',
        name: 'Pigeon & Poodle',
        category: 'baby-gear',
        description: 'Adorable local gift and kids shop with unique toys, books, and baby gear. Great for shower gifts, birthday presents, and things you\'d never find at a big box store.',
        address: '3129 N Broadway, Chicago, IL 60657',
        neighborhood: 'Lakeview',
        ageRanges: [
            'infant',
            'baby',
            'toddler',
            'preschool'
        ],
        tags: [
            'local',
            'gifts',
            'toys',
            'books',
            'unique'
        ]
    }
];
}),
"[project]/src/components/AgeTag.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AGE_CONFIG",
    ()=>AGE_CONFIG,
    "default",
    ()=>AgeTag
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const AGE_CONFIG = {
    infant: {
        label: 'Infant 0–6m',
        bg: 'bg-plum/15',
        text: 'text-pink-700'
    },
    baby: {
        label: 'Baby 6–12m',
        bg: 'bg-teal/15',
        text: 'text-blue-700'
    },
    toddler: {
        label: 'Toddler 1–3',
        bg: 'bg-coral/15',
        text: 'text-orange-700'
    },
    preschool: {
        label: 'Preschool 3–5',
        bg: 'bg-sunny/25',
        text: 'text-amber-700'
    },
    'school-age': {
        label: 'School Age 5+',
        bg: 'bg-mint/15',
        text: 'text-sky-600'
    },
    'all-ages': {
        label: 'All Ages',
        bg: 'bg-forest/10',
        text: 'text-green-800'
    }
};
function AgeTag({ age, size = 'sm' }) {
    const config = AGE_CONFIG[age];
    const sizeClasses = size === 'sm' ? 'text-xs px-2.5 py-1' : 'text-sm px-3 py-1.5';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `inline-flex items-center rounded-full font-semibold ${sizeClasses} ${config.bg} ${config.text}`,
        children: config.label
    }, void 0, false, {
        fileName: "[project]/src/components/AgeTag.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/src/components/ResourceCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResourceCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AgeTag$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/AgeTag.tsx [app-ssr] (ecmascript)");
;
;
const CATEGORY_CONFIG = {
    'classes-activities': {
        label: 'Classes & Activities',
        accent: 'bg-coral'
    },
    'birthday-venues': {
        label: 'Birthday Venues',
        accent: 'bg-plum'
    },
    'pediatricians-health': {
        label: 'Pediatricians & Health',
        accent: 'bg-teal'
    },
    'playgrounds-parks': {
        label: 'Playgrounds & Parks',
        accent: 'bg-mint'
    },
    'baby-gear': {
        label: 'Baby Gear & Shopping',
        accent: 'bg-sunny'
    },
    'restaurants-cafes': {
        label: 'Restaurants & Cafes',
        accent: 'bg-orange-400'
    },
    'childcare': {
        label: 'Childcare',
        accent: 'bg-blue-400'
    }
};
function ResourceCard({ resource }) {
    const config = CATEGORY_CONFIG[resource.category] ?? {
        label: resource.category,
        accent: 'bg-gray-400'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-border-subtle",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `h-1.5 w-full ${config.accent}`
            }, void 0, false, {
                fileName: "[project]/src/components/ResourceCard.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6 flex flex-col gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-semibold text-text-muted uppercase tracking-wide mb-1",
                                children: resource.neighborhood
                            }, void 0, false, {
                                fileName: "[project]/src/components/ResourceCard.tsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-display font-bold text-ink text-lg leading-snug",
                                children: resource.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/ResourceCard.tsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ResourceCard.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-ink/70 text-sm leading-relaxed line-clamp-3 flex-1",
                        children: resource.description
                    }, void 0, false, {
                        fileName: "[project]/src/components/ResourceCard.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    resource.tags.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-1.5",
                        children: resource.tags.slice(0, 4).map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs bg-surface text-text-muted px-2 py-0.5 rounded-full",
                                children: tag
                            }, tag, false, {
                                fileName: "[project]/src/components/ResourceCard.tsx",
                                lineNumber: 46,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ResourceCard.tsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-1.5",
                        children: [
                            resource.ageRanges.slice(0, 3).map((age)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AgeTag$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    age: age
                                }, age, false, {
                                    fileName: "[project]/src/components/ResourceCard.tsx",
                                    lineNumber: 56,
                                    columnNumber: 13
                                }, this)),
                            resource.ageRanges.length > 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs bg-surface text-text-muted px-2.5 py-1 rounded-full font-medium",
                                children: [
                                    "+",
                                    resource.ageRanges.length - 3,
                                    " more"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ResourceCard.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ResourceCard.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-3 pt-1 border-t border-border-subtle",
                        children: [
                            resource.website && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: resource.website,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-sm font-semibold text-forest hover:underline",
                                children: "Visit Website →"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ResourceCard.tsx",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this),
                            resource.phone && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `tel:${resource.phone}`,
                                className: "text-sm font-semibold text-text-muted hover:text-ink transition-colors",
                                children: resource.phone
                            }, void 0, false, {
                                fileName: "[project]/src/components/ResourceCard.tsx",
                                lineNumber: 78,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ResourceCard.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ResourceCard.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ResourceCard.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/resources/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResourcesPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$resources$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/resources.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ResourceCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ResourceCard.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const CATEGORIES = [
    {
        value: 'all',
        label: 'All Resources',
        emoji: '✨'
    },
    {
        value: 'classes-activities',
        label: 'Classes & Activities',
        emoji: '🎨'
    },
    {
        value: 'birthday-venues',
        label: 'Birthday Venues',
        emoji: '🎂'
    },
    {
        value: 'pediatricians-health',
        label: 'Pediatricians',
        emoji: '🩺'
    },
    {
        value: 'playgrounds-parks',
        label: 'Parks & Playgrounds',
        emoji: '🌳'
    },
    {
        value: 'baby-gear',
        label: 'Baby Gear & Shopping',
        emoji: '🛒'
    }
];
const CATEGORY_ACCENT = {
    'classes-activities': 'bg-coral',
    'birthday-venues': 'bg-plum',
    'pediatricians-health': 'bg-teal',
    'playgrounds-parks': 'bg-mint',
    'baby-gear': 'bg-sunny'
};
function ResourcesPage() {
    const [activeCategory, setActiveCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        let list = activeCategory === 'all' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$resources$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resources"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$resources$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resources"].filter((r)=>r.category === activeCategory);
        if (search.trim()) {
            const q = search.toLowerCase();
            list = list.filter((r)=>r.name.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.tags.some((t)=>t.toLowerCase().includes(q)) || r.neighborhood.toLowerCase().includes(q));
        }
        return list;
    }, [
        activeCategory,
        search
    ]);
    // Group resources by category for "all" view
    const grouped = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (activeCategory !== 'all' || search.trim()) return null;
        const groups = {};
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$resources$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resources"].forEach((r)=>{
            if (!groups[r.category]) groups[r.category] = [];
            groups[r.category].push(r);
        });
        return groups;
    }, [
        activeCategory,
        search
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-white border-b border-border-subtle",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-6xl mx-auto px-5 sm:px-6 py-14",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-forest font-semibold text-sm uppercase tracking-widest mb-2",
                            children: "Lakeview Littles"
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 62,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "font-display font-extrabold text-4xl sm:text-5xl text-ink mb-3",
                            children: "Resources Directory"
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 63,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-text-muted text-lg max-w-xl mb-8",
                            children: "The best Lakeview-area classes, parks, doctors, birthday venues, and more — curated and organized."
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative max-w-md",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-lg",
                                    children: "🔍"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/resources/page.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    value: search,
                                    onChange: (e)=>setSearch(e.target.value),
                                    placeholder: "Search resources...",
                                    className: "w-full pl-11 pr-4 py-3 rounded-2xl border border-border-subtle bg-surface text-sm text-ink placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest transition-colors"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/resources/page.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/resources/page.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/resources/page.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "sticky top-16 z-40 bg-white/95 backdrop-blur-sm border-b border-border-subtle",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-6xl mx-auto px-5 sm:px-6 py-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2 overflow-x-auto pb-1 scrollbar-none",
                        children: CATEGORIES.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>{
                                    setActiveCategory(cat.value);
                                    setSearch('');
                                },
                                className: `flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full transition-all whitespace-nowrap ${activeCategory === cat.value ? 'bg-ink text-white' : 'bg-surface text-text-muted hover:bg-gray-100 hover:text-ink'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: cat.emoji
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resources/page.tsx",
                                        lineNumber: 97,
                                        columnNumber: 17
                                    }, this),
                                    cat.label
                                ]
                            }, cat.value, true, {
                                fileName: "[project]/src/app/resources/page.tsx",
                                lineNumber: 88,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/resources/page.tsx",
                        lineNumber: 86,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/resources/page.tsx",
                    lineNumber: 85,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/resources/page.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "max-w-6xl mx-auto px-5 sm:px-6 py-12",
                children: filtered.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center py-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-5xl mb-4 block",
                            children: "🤔"
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 109,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "font-display font-bold text-xl text-ink mb-2",
                            children: "Nothing found"
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 110,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-text-muted",
                            children: "Try adjusting your search or category filter."
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 111,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                setSearch('');
                                setActiveCategory('all');
                            },
                            className: "mt-4 text-forest font-semibold text-sm hover:underline",
                            children: "Clear filters"
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 112,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/resources/page.tsx",
                    lineNumber: 108,
                    columnNumber: 11
                }, this) : grouped && !search ? // Grouped view
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-14",
                    children: Object.entries(grouped).map(([category, items])=>{
                        const catConfig = CATEGORIES.find((c)=>c.value === category);
                        const accent = CATEGORY_ACCENT[category] ?? 'bg-gray-400';
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3 mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `w-1 h-8 rounded-full ${accent}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/resources/page.tsx",
                                            lineNumber: 128,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "font-display font-bold text-2xl text-ink",
                                            children: [
                                                catConfig?.emoji,
                                                " ",
                                                catConfig?.label ?? category
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/resources/page.tsx",
                                            lineNumber: 129,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/resources/page.tsx",
                                    lineNumber: 127,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
                                    children: items.map((resource)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ResourceCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            resource: resource
                                        }, resource.id, false, {
                                            fileName: "[project]/src/app/resources/page.tsx",
                                            lineNumber: 135,
                                            columnNumber: 23
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/resources/page.tsx",
                                    lineNumber: 133,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, category, true, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 126,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/app/resources/page.tsx",
                    lineNumber: 121,
                    columnNumber: 11
                }, this) : // Flat filtered view
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-text-muted text-sm mb-6",
                            children: [
                                "Showing ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-semibold text-ink",
                                    children: filtered.length
                                }, void 0, false, {
                                    fileName: "[project]/src/app/resources/page.tsx",
                                    lineNumber: 146,
                                    columnNumber: 23
                                }, this),
                                " resource",
                                filtered.length !== 1 ? 's' : '',
                                search && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        " matching “",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-semibold text-ink",
                                            children: search
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/resources/page.tsx",
                                            lineNumber: 147,
                                            columnNumber: 45
                                        }, this),
                                        "”"
                                    ]
                                }, void 0, true)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 145,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
                            children: filtered.map((resource)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ResourceCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    resource: resource
                                }, resource.id, false, {
                                    fileName: "[project]/src/app/resources/page.tsx",
                                    lineNumber: 151,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 149,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/src/app/resources/page.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-surface py-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-6xl mx-auto px-5 sm:px-6 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "font-display font-bold text-2xl text-ink mb-3",
                            children: "Know a resource we're missing?"
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 161,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-text-muted mb-6",
                            children: "Recommend a business, park, class, or service you love."
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 164,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "mailto:hello@lakeviewlittles.com?subject=Resource Suggestion",
                            className: "bg-teal text-white font-semibold px-6 py-3 rounded-2xl hover:opacity-90 transition-opacity inline-block",
                            children: "Suggest a Resource →"
                        }, void 0, false, {
                            fileName: "[project]/src/app/resources/page.tsx",
                            lineNumber: 167,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/resources/page.tsx",
                    lineNumber: 160,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/resources/page.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
];

//# sourceMappingURL=src_99178f3d._.js.map