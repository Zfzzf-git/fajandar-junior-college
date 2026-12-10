/**
 * FAJANDAR JUNIOR COLLEGE, VAHOOR
 * Educational Videos Page Engine (Connected to videos-data.js)
 * - Reads flat entries from window.EDUCATIONAL_VIDEOS (videos-data.js)
 * - Builds ONLY the 3 main stream cards (Arts, Commerce, Science)
 * - Groups multiple entries with the same (stream, subject) into one subject card
 * - Extracts YouTube IDs safely from youtube.com/watch?v=, youtu.be/, embed/, shorts/, live/
 * - Displays YouTube thumbnails, Watch on Website modal player, and Open on YouTube links
 * - Keeps entries with empty/invalid URLs safely in the Video Link Pending state
 */

document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    const STREAM_DEFINITIONS = [
        {
            id: 'arts',
            label: 'Arts',
            fullLabel: 'Arts Stream',
            tagline: 'Humanities, Languages & Social Sciences'
        },
        {
            id: 'commerce',
            label: 'Commerce',
            fullLabel: 'Commerce Stream',
            tagline: 'Accountancy, Economics, Secretarial Practice & Management'
        },
        {
            id: 'science',
            label: 'Science',
            fullLabel: 'Science Stream',
            tagline: 'Mathematics, Information Technology & Core Sciences'
        }
    ];

    const SUBJECT_ALIASES = {
        'book keeping & accountancy': ['BK', 'B.K.', 'Accountancy', 'Accounts'],
        'economics': ['Eco'],
        'secretarial practice': ['SP', 'S.P.'],
        'organization of commerce & management': ['OC', 'OCM', 'O.C.', 'O.C.M.'],
        'information technology': ['IT', 'I.T.', 'Computer'],
        'political science': ['Pol Sci', 'Politics'],
        'sociology': ['Socio'],
        'english': ['Compulsory English', 'Yuvakbharati'],
        'mathematics': ['Maths', 'Math', 'Mathematics & Statistics'],
        'biology': ['Bio'],
        'physics': ['Phy'],
        'chemistry': ['Chem']
    };

    function slugify(value) {
        return String(value || '')
            .toLowerCase()
            .replace(/&/g, 'and')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    function normalizeClassLabel(rawClass) {
        const cleaned = String(rawClass || 'XII').trim();
        if (!cleaned) return 'Class XII';
        if (/^class\s+/i.test(cleaned)) return cleaned;
        return 'Class ' + cleaned;
    }

    function buildStreamsFromData(rawEntries) {
        const streamContainers = STREAM_DEFINITIONS.map(function (def) {
            return {
                id: def.id,
                label: def.label,
                fullLabel: def.fullLabel,
                tagline: def.tagline,
                subjects: [],
                _subjectIndex: {}
            };
        });

        const streamByKey = {};
        streamContainers.forEach(function (st) {
            streamByKey[st.id] = st;
            streamByKey[st.label.toLowerCase()] = st;
            streamByKey[st.fullLabel.toLowerCase()] = st;
        });

        (Array.isArray(rawEntries) ? rawEntries : []).forEach(function (entry, idx) {
            if (!entry || typeof entry !== 'object') return;
            const streamKey = String(entry.stream || '').trim().toLowerCase();
            const streamObj = streamByKey[streamKey];
            const subjectName = String(entry.subject || '').trim();
            if (!streamObj || !subjectName) return;

            const subjectKey = subjectName.toLowerCase();
            let subjectGroup = streamObj._subjectIndex[subjectKey];
            const classLabel = normalizeClassLabel(entry.class || entry.classLevel);

            if (!subjectGroup) {
                subjectGroup = {
                    id: streamObj.id + '-' + slugify(subjectName),
                    subject: subjectName,
                    classLevel: classLabel,
                    searchAliases: SUBJECT_ALIASES[subjectKey] || [],
                    videos: []
                };
                streamObj._subjectIndex[subjectKey] = subjectGroup;
                streamObj.subjects.push(subjectGroup);
            }

            subjectGroup.videos.push({
                id: streamObj.id + '-' + slugify(subjectName) + '-' + String(idx + 1),
                classLevel: classLabel,
                teacherName: String(entry.teacherName || ''),
                title: String(entry.videoTitle || entry.title || ''),
                youtubeUrl: String(entry.youtubeUrl || '')
            });
        });

        return streamContainers.map(function (st) {
            return {
                id: st.id,
                label: st.label,
                fullLabel: st.fullLabel,
                tagline: st.tagline,
                subjects: st.subjects
            };
        });
    }

    const rawVideosList = (typeof EDUCATIONAL_VIDEOS !== 'undefined' && Array.isArray(EDUCATIONAL_VIDEOS))
        ? EDUCATIONAL_VIDEOS
        : (Array.isArray(window.EDUCATIONAL_VIDEOS) ? window.EDUCATIONAL_VIDEOS : []);
    const streamsData = buildStreamsFromData(rawVideosList);

    const streamTabsEl = document.getElementById('ev-stream-tabs');
    const classFilterRowEl = document.getElementById('ev-class-filter-row');
    const classTabsEl = document.getElementById('ev-class-tabs');
    const searchInputEl = document.getElementById('ev-search-input');
    const searchClearEl = document.getElementById('ev-search-clear');
    const statusSummaryEl = document.getElementById('ev-status-summary');
    const catalogContainerEl = document.getElementById('ev-catalog-container');

    const playerModalEl = document.getElementById('ev-player-modal');
    const playerIframeEl = document.getElementById('ev-player-iframe');
    const playerCloseEl = document.getElementById('ev-player-close');
    const playerTitleEl = document.getElementById('ev-player-title');
    const playerMetaEl = document.getElementById('ev-player-meta');
    const playerBadgesEl = document.getElementById('ev-player-badges');
    const playerYoutubeLinkEl = document.getElementById('ev-player-youtube-link');

    if (!catalogContainerEl || !streamTabsEl) return;

    const streamMap = {};
    streamsData.forEach(function (stream) {
        streamMap[stream.id] = stream;
    });

    const state = {
        activeStream: 'all',
        activeClass: 'all',
        searchQuery: ''
    };

    let lastFocusedTrigger = null;

    function initStreamFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const paramStream = (params.get('stream') || '').trim().toLowerCase();
        const hashStream = window.location.hash.replace('#', '').replace(/^stream-/, '').trim().toLowerCase();
        const candidate = paramStream || hashStream;
        if (candidate && streamMap[candidate]) {
            state.activeStream = candidate;
        }
    }

    function escapeHtml(str) {
        return String(str || '').replace(/[&<>'"]/g, function (ch) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[ch];
        });
    }

    function escapeRegex(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    /**
     * Extracts a valid 11-character YouTube video ID from standard YouTube URLs.
     * Supports youtube.com/watch?v=, youtu.be/, embed/, shorts/, live/ (with or without https://).
     * Returns null for empty strings, placeholders, or invalid/non-YouTube URLs.
     */
    function parseYouTubeUrl(rawUrl) {
        if (!rawUrl || typeof rawUrl !== 'string') return null;
        let trimmed = rawUrl.trim();
        if (!trimmed) return null;

        if (/^(www\.)?(youtube\.com|m\.youtube\.com|youtu\.be)\//i.test(trimmed)) {
            trimmed = 'https://' + trimmed;
        }

        let parsed;
        try {
            parsed = new URL(trimmed);
        } catch (err) {
            return null;
        }

        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
            return null;
        }

        const host = parsed.hostname.toLowerCase();
        const allowedHosts = [
            'youtube.com',
            'www.youtube.com',
            'm.youtube.com',
            'music.youtube.com',
            'youtu.be',
            'www.youtu.be',
            'youtube-nocookie.com',
            'www.youtube-nocookie.com'
        ];
        if (allowedHosts.indexOf(host) === -1) {
            return null;
        }

        let videoId = '';
        if (host === 'youtu.be' || host === 'www.youtu.be') {
            videoId = parsed.pathname.split('/').filter(Boolean)[0] || '';
        } else {
            const vParam = parsed.searchParams.get('v');
            if (vParam) {
                videoId = vParam;
            } else {
                const segments = parsed.pathname.split('/').filter(Boolean);
                const prefixTypes = ['embed', 'shorts', 'live', 'v'];
                if (segments.length >= 2 && prefixTypes.indexOf(segments[0]) !== -1) {
                    videoId = segments[1];
                }
            }
        }

        if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
            return null;
        }

        return {
            videoId: videoId,
            originalUrl: parsed.href,
            embedUrl: 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0',
            thumbnailUrl: 'https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg'
        };
    }

    function getStreamBadgeClass(streamId) {
        if (streamId === 'arts') return 'badge-arts';
        if (streamId === 'commerce') return 'badge-commerce';
        if (streamId === 'science') return 'badge-science';
        return 'badge-english';
    }

    function getAvailableClasses() {
        const classSet = [];
        streamsData.forEach(function (stream) {
            const subjects = Array.isArray(stream.subjects) ? stream.subjects : [];
            subjects.forEach(function (subj) {
                const videos = Array.isArray(subj.videos) ? subj.videos : [];
                videos.forEach(function (vid) {
                    const cls = (vid.classLevel || subj.classLevel || 'Class XII').trim();
                    if (cls && classSet.indexOf(cls) === -1) {
                        classSet.push(cls);
                    }
                });
            });
        });
        return classSet;
    }

    function renderStreamFilterTabs() {
        const buttons = [{ id: 'all', label: 'All Streams' }].concat(
            streamsData.map(function (stream) {
                return { id: stream.id, label: stream.fullLabel };
            })
        );

        streamTabsEl.innerHTML = buttons.map(function (btn) {
            const isActive = state.activeStream === btn.id;
            return (
                '<button type="button" class="tab-pill-btn' + (isActive ? ' active' : '') + '"' +
                ' data-stream="' + escapeHtml(btn.id) + '"' +
                ' aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
                escapeHtml(btn.label) +
                '</button>'
            );
        }).join('');
    }

    function renderClassFilterRow() {
        if (!classFilterRowEl || !classTabsEl) return;
        const classes = getAvailableClasses();
        if (classes.length <= 1) {
            classFilterRowEl.hidden = true;
            return;
        }

        classFilterRowEl.hidden = false;
        const items = [{ id: 'all', label: 'All Classes' }].concat(
            classes.map(function (cls) {
                return { id: cls, label: cls };
            })
        );

        classTabsEl.innerHTML = items.map(function (item) {
            const isActive = state.activeClass === item.id;
            return (
                '<button type="button" class="tab-pill-btn' + (isActive ? ' active' : '') + '"' +
                ' data-class="' + escapeHtml(item.id) + '"' +
                ' aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
                escapeHtml(item.label) +
                '</button>'
            );
        }).join('');
    }

    function textMatchesQuery(candidates, query) {
        if (!query) return true;
        if (query.length <= 2) {
            const boundaryRe = new RegExp('(^|[\\s&./-])' + escapeRegex(query), 'i');
            return candidates.some(function (text) {
                return boundaryRe.test(String(text || ''));
            });
        }
        const joined = candidates.join(' ').toLowerCase();
        return joined.indexOf(query) !== -1;
    }

    function subjectMatchesQuery(stream, subj, query) {
        if (!query) return true;
        const candidates = [
            subj.subject,
            subj.classLevel,
            stream.label,
            stream.fullLabel
        ];
        if (Array.isArray(subj.searchAliases)) {
            candidates.push.apply(candidates, subj.searchAliases);
        }
        return textMatchesQuery(candidates, query);
    }

    function videoMatchesQuery(vid, query) {
        if (!query) return true;
        return textMatchesQuery([
            vid.teacherName || '',
            vid.title || '',
            vid.classLevel || ''
        ], query);
    }

    function buildSingleVideoContentHtml(stream, subj, vid, showSlotLabel) {
        const parsedYt = parseYouTubeUrl(vid.youtubeUrl);
        const classLabel = (vid.classLevel || subj.classLevel || 'Class XII').trim();
        const teacherTrimmed = (vid.teacherName || '').trim();
        const titleTrimmed = (vid.title || '').trim();

        const hasValidUrl = parsedYt !== null;
        const displayTitle = titleTrimmed || '[Video Title — To Be Added]';
        const displayTeacher = teacherTrimmed || '[Teacher Name — To Be Added]';
        const streamBadgeClass = getStreamBadgeClass(stream.id);

        const thumbHtml = hasValidUrl
            ? (
                '<div class="ev-thumb-wrap is-playable" data-watch-trigger="true"' +
                ' data-stream-id="' + escapeHtml(stream.id) + '"' +
                ' data-subject-id="' + escapeHtml(subj.id) + '"' +
                ' data-video-id="' + escapeHtml(vid.id) + '"' +
                ' role="button" tabindex="0" aria-label="Watch ' + escapeHtml(subj.subject + (titleTrimmed ? ' — ' + titleTrimmed : '')) + ' on website">' +
                '<img class="ev-thumb-img" src="' + escapeHtml(parsedYt.thumbnailUrl) + '"' +
                ' alt="' + escapeHtml(subj.subject + (titleTrimmed ? ' — ' + titleTrimmed : ' Video Thumbnail')) + '" loading="lazy">' +
                '<div class="ev-thumb-play-overlay">' +
                '<span class="ev-play-circle" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="8,5 19,12 8,19"/></svg>' +
                '</span>' +
                '</div>' +
                '<span class="ev-thumb-corner-badge">' + escapeHtml(classLabel) + '</span>' +
                (showSlotLabel ? '<span class="ev-thumb-slot-badge">' + escapeHtml(showSlotLabel) + '</span>' : '') +
                '</div>'
            )
            : (
                '<div class="ev-thumb-wrap">' +
                '<div class="ev-thumb-placeholder">' +
                '<div class="ev-placeholder-icon-ring" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
                '<rect x="2" y="5" width="15" height="14" rx="2"/>' +
                '<polygon points="22 7 17 11 17 13 22 17 22 7"/>' +
                '</svg>' +
                '</div>' +
                '<span class="ev-placeholder-label">Video Link Pending</span>' +
                '<span class="ev-placeholder-sub">YouTube thumbnail &amp; lecture will appear once URL is added</span>' +
                '</div>' +
                '<span class="ev-thumb-corner-badge">' + escapeHtml(classLabel) + '</span>' +
                (showSlotLabel ? '<span class="ev-thumb-slot-badge">' + escapeHtml(showSlotLabel) + '</span>' : '') +
                '</div>'
            );

        const actionsHtml = hasValidUrl
            ? (
                '<div class="ev-card-actions">' +
                '<button type="button" class="btn btn-primary ev-action-btn" data-action="watch"' +
                ' data-stream-id="' + escapeHtml(stream.id) + '"' +
                ' data-subject-id="' + escapeHtml(subj.id) + '"' +
                ' data-video-id="' + escapeHtml(vid.id) + '">' +
                '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><polygon points="7,5 19,12 7,19"/></svg>' +
                ' Watch on Website' +
                '</button>' +
                '<a href="' + escapeHtml(parsedYt.originalUrl) + '" target="_blank" rel="noopener noreferrer"' +
                ' class="btn btn-secondary ev-action-btn">' +
                'Open on YouTube' +
                '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>' +
                '<polyline points="15 3 21 3 21 9"/>' +
                '<line x1="10" y1="14" x2="21" y2="3"/>' +
                '</svg>' +
                '</a>' +
                '</div>'
            )
            : (
                '<div class="ev-card-actions">' +
                '<button type="button" class="ev-action-btn-disabled" disabled aria-disabled="true" title="Video URL not added yet">Watch on Website</button>' +
                '<button type="button" class="ev-action-btn-disabled" disabled aria-disabled="true" title="Video URL not added yet">Open on YouTube</button>' +
                '<p class="ev-pending-note">Actions disabled until a valid YouTube URL is added.</p>' +
                '</div>'
            );

        return (
            thumbHtml +
            '<div class="ev-card-body">' +
            '<div class="ev-card-meta-badges">' +
            '<span class="ev-class-chip">' + escapeHtml(classLabel) + '</span>' +
            '<span class="ev-stream-chip ' + streamBadgeClass + '">' + escapeHtml(stream.label) + '</span>' +
            '</div>' +
            '<h3 class="ev-subject-name">' + escapeHtml(subj.subject) + '</h3>' +
            '<p class="ev-video-title' + (titleTrimmed ? '' : ' is-placeholder') + '">' + escapeHtml(displayTitle) + '</p>' +
            '<div class="ev-teacher-row">' +
            '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>' +
            '<circle cx="12" cy="7" r="4"/>' +
            '</svg>' +
            '<span><strong>Teacher:</strong> ' +
            (teacherTrimmed
                ? escapeHtml(displayTeacher)
                : '<span class="ev-teacher-name-placeholder">' + escapeHtml(displayTeacher) + '</span>') +
            '</span>' +
            '</div>' +
            actionsHtml +
            '</div>'
        );
    }

    function buildSubjectCardHtml(stream, subj, visibleVideos) {
        const primaryVideo = visibleVideos[0];
        const extraVideos = visibleVideos.slice(1);
        const primarySlotLabel = extraVideos.length > 0 ? 'Lecture 1' : '';

        let extraHtml = '';
        if (extraVideos.length > 0) {
            extraHtml = '<div class="ev-extra-lectures">' + extraVideos.map(function (vid, idx) {
                const parsedYt = parseYouTubeUrl(vid.youtubeUrl);
                const titleTrimmed = (vid.title || '').trim();
                const teacherTrimmed = (vid.teacherName || '').trim();
                const displayTitle = titleTrimmed || '[Lecture ' + (idx + 2) + ' Title — To Be Added]';
                const displayTeacher = teacherTrimmed || '[Teacher Name — To Be Added]';

                return (
                    '<div class="ev-extra-lecture-item">' +
                    '<div class="ev-extra-lecture-meta">' +
                    '<span class="ev-extra-lecture-num">Lecture ' + (idx + 2) + '</span>' +
                    '<p class="ev-extra-lecture-title' + (titleTrimmed ? '' : ' is-placeholder') + '">' + escapeHtml(displayTitle) + '</p>' +
                    '<span class="ev-extra-lecture-teacher">Teacher: ' + escapeHtml(displayTeacher) + '</span>' +
                    '</div>' +
                    (parsedYt
                        ? (
                            '<div class="ev-card-actions">' +
                            '<button type="button" class="btn btn-primary ev-action-btn" data-action="watch"' +
                            ' data-stream-id="' + escapeHtml(stream.id) + '"' +
                            ' data-subject-id="' + escapeHtml(subj.id) + '"' +
                            ' data-video-id="' + escapeHtml(vid.id) + '">Watch on Website</button>' +
                            '<a href="' + escapeHtml(parsedYt.originalUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary ev-action-btn">Open on YouTube</a>' +
                            '</div>'
                        )
                        : (
                            '<div class="ev-card-actions">' +
                            '<button type="button" class="ev-action-btn-disabled" disabled aria-disabled="true">Watch on Website</button>' +
                            '<button type="button" class="ev-action-btn-disabled" disabled aria-disabled="true">Open on YouTube</button>' +
                            '</div>'
                        )) +
                    '</div>'
                );
            }).join('') + '</div>';
        }

        return (
            '<article class="ev-video-card"' +
            ' data-stream-id="' + escapeHtml(stream.id) + '"' +
            ' data-subject-id="' + escapeHtml(subj.id) + '"' +
            ' data-video-id="' + escapeHtml(primaryVideo.id) + '">' +
            buildSingleVideoContentHtml(stream, subj, primaryVideo, primarySlotLabel) +
            extraHtml +
            '</article>'
        );
    }

    function renderCatalog() {
        const query = state.searchQuery.trim().toLowerCase();
        const visibleStreams = [];
        let totalVisibleSubjects = 0;

        streamsData.forEach(function (stream) {
            if (state.activeStream !== 'all' && stream.id !== state.activeStream) {
                return;
            }

            const streamSubjects = Array.isArray(stream.subjects) ? stream.subjects : [];
            const filteredSubjects = [];

            streamSubjects.forEach(function (subj) {
                const allVideos = Array.isArray(subj.videos) ? subj.videos : [];
                const classVideos = allVideos.filter(function (vid) {
                    if (state.activeClass === 'all') return true;
                    const cls = (vid.classLevel || subj.classLevel || 'Class XII').trim();
                    return cls === state.activeClass;
                });

                if (!classVideos.length) return;

                const directSubjectMatch = subjectMatchesQuery(stream, subj, query);
                const matchingVideos = directSubjectMatch
                    ? classVideos
                    : classVideos.filter(function (vid) {
                        return videoMatchesQuery(vid, query);
                    });

                if (!matchingVideos.length) return;

                filteredSubjects.push({
                    subject: subj,
                    videos: matchingVideos
                });
            });

            if (!filteredSubjects.length) return;

            totalVisibleSubjects += filteredSubjects.length;
            visibleStreams.push({
                stream: stream,
                subjects: filteredSubjects,
                totalStreamSubjects: streamSubjects.length
            });
        });

        if (statusSummaryEl) {
            const streamWord = visibleStreams.length === 1 ? 'stream card' : 'stream cards';
            const subjWord = totalVisibleSubjects === 1 ? 'subject entry' : 'subject entries';
            const filterNote = state.activeStream === 'all'
                ? 'across Arts, Commerce, and Science'
                : 'in ' + (streamMap[state.activeStream] ? streamMap[state.activeStream].fullLabel : state.activeStream);
            statusSummaryEl.innerHTML =
                'Showing <strong>' + visibleStreams.length + '</strong> ' + streamWord +
                ' &bull; <strong>' + totalVisibleSubjects + '</strong> ' + subjWord +
                ' ' + escapeHtml(filterNote) + '.';
        }

        if (!visibleStreams.length) {
            catalogContainerEl.innerHTML = (
                '<div class="ev-empty-state">' +
                '<h3>No Matching Subjects Found</h3>' +
                '<p>Try clearing your search term or switching back to All Streams.</p>' +
                '<button type="button" class="btn btn-primary" id="ev-reset-filters-btn">Show All 3 Streams</button>' +
                '</div>'
            );
            const resetBtn = document.getElementById('ev-reset-filters-btn');
            if (resetBtn) {
                resetBtn.addEventListener('click', resetAllFilters);
            }
            window.dispatchEvent(new Event('scroll'));
            return;
        }

        catalogContainerEl.innerHTML = visibleStreams.map(function (entry) {
            const stream = entry.stream;
            const streamBadgeClass = getStreamBadgeClass(stream.id);
            const countText = entry.subjects.length === entry.totalStreamSubjects
                ? entry.subjects.length + ' Subjects'
                : entry.subjects.length + ' of ' + entry.totalStreamSubjects + ' Subjects';

            return (
                '<section class="ev-stream-card ev-stream-card--' + escapeHtml(stream.id) + '"' +
                ' id="stream-' + escapeHtml(stream.id) + '"' +
                ' data-stream-card="' + escapeHtml(stream.id) + '"' +
                ' aria-labelledby="stream-heading-' + escapeHtml(stream.id) + '">' +
                '<header class="ev-stream-header">' +
                '<div class="ev-stream-title-group">' +
                '<span class="ev-stream-chip ' + streamBadgeClass + '">' + escapeHtml(stream.fullLabel) + '</span>' +
                '<h2 class="ev-stream-title" id="stream-heading-' + escapeHtml(stream.id) + '">' + escapeHtml(stream.label) + '</h2>' +
                (stream.tagline ? '<p class="ev-stream-tagline">' + escapeHtml(stream.tagline) + '</p>' : '') +
                '</div>' +
                '<div class="ev-stream-meta-right">' +
                '<span class="ev-class-chip">Class XII (HSC)</span>' +
                '<span class="ev-count-chip">' + escapeHtml(countText) + '</span>' +
                '</div>' +
                '</header>' +
                '<div class="ev-stream-subjects-grid">' +
                entry.subjects.map(function (item) {
                    return buildSubjectCardHtml(stream, item.subject, item.videos);
                }).join('') +
                '</div>' +
                '</section>'
            );
        }).join('');

        window.dispatchEvent(new Event('scroll'));
    }

    function resetAllFilters() {
        state.activeStream = 'all';
        state.activeClass = 'all';
        state.searchQuery = '';
        if (searchInputEl) searchInputEl.value = '';
        updateClearBtnVisibility();
        renderStreamFilterTabs();
        renderClassFilterRow();
        renderCatalog();
    }

    function updateClearBtnVisibility() {
        if (!searchClearEl || !searchInputEl) return;
        searchClearEl.classList.toggle('is-visible', searchInputEl.value.trim().length > 0);
    }

    function findStreamSubjectVideo(streamId, subjectId, videoId) {
        const stream = streamMap[streamId];
        if (!stream) return null;
        const subj = (stream.subjects || []).find(function (s) { return s.id === subjectId; });
        if (!subj) return null;
        const vid = (subj.videos || []).find(function (v) { return v.id === videoId; });
        if (!vid) return null;
        return { stream: stream, subject: subj, video: vid };
    }

    function openVideoModal(triggerEl) {
        if (!playerModalEl || !playerIframeEl || !triggerEl) return;
        const streamId = triggerEl.getAttribute('data-stream-id');
        const subjectId = triggerEl.getAttribute('data-subject-id');
        const videoId = triggerEl.getAttribute('data-video-id');
        const match = findStreamSubjectVideo(streamId, subjectId, videoId);
        if (!match) return;

        const parsedYt = parseYouTubeUrl(match.video.youtubeUrl);
        if (!parsedYt) return;

        lastFocusedTrigger = triggerEl;

        const classLabel = (match.video.classLevel || match.subject.classLevel || 'Class XII').trim();
        const titleTrimmed = (match.video.title || '').trim();
        const titleText = titleTrimmed || (classLabel + ' Lecture');
        const teacherText = (match.video.teacherName || '').trim() || '[Teacher Name — To Be Added]';
        const streamBadgeClass = getStreamBadgeClass(match.stream.id);

        if (playerBadgesEl) {
            playerBadgesEl.innerHTML =
                '<span class="ev-class-chip">' + escapeHtml(classLabel) + '</span> ' +
                '<span class="ev-stream-chip ' + streamBadgeClass + '">' + escapeHtml(match.stream.fullLabel) + '</span> ' +
                '<span class="ev-subject-mini-badge">' + escapeHtml(match.subject.subject) + '</span>';
        }
        if (playerTitleEl) playerTitleEl.textContent = match.subject.subject + ' — ' + titleText;
        if (playerMetaEl) playerMetaEl.textContent = 'Teacher: ' + teacherText;
        if (playerYoutubeLinkEl) playerYoutubeLinkEl.setAttribute('href', parsedYt.originalUrl);

        playerIframeEl.setAttribute('title', match.subject.subject + ' — ' + titleText);
        playerIframeEl.setAttribute('src', parsedYt.embedUrl);

        playerModalEl.classList.add('is-open');
        playerModalEl.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        if (playerCloseEl) {
            setTimeout(function () { playerCloseEl.focus(); }, 50);
        }
    }

    function closeVideoModal() {
        if (!playerModalEl || !playerModalEl.classList.contains('is-open')) return;
        playerModalEl.classList.remove('is-open');
        playerModalEl.setAttribute('aria-hidden', 'true');
        if (playerIframeEl) {
            playerIframeEl.setAttribute('src', 'about:blank');
            playerIframeEl.removeAttribute('src');
        }
        document.body.style.overflow = '';
        if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
            lastFocusedTrigger.focus();
        }
        lastFocusedTrigger = null;
    }

    // Stream filter click handling
    streamTabsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-stream]');
        if (!btn) return;
        const selected = btn.getAttribute('data-stream') || 'all';
        if (state.activeStream === selected) return;
        state.activeStream = selected;
        renderStreamFilterTabs();
        renderCatalog();
    });

    // Future class filter click handling
    if (classTabsEl) {
        classTabsEl.addEventListener('click', function (e) {
            const btn = e.target.closest('button[data-class]');
            if (!btn) return;
            const selected = btn.getAttribute('data-class') || 'all';
            if (state.activeClass === selected) return;
            state.activeClass = selected;
            renderClassFilterRow();
            renderCatalog();
        });
    }

    // Subject search input handling
    if (searchInputEl) {
        searchInputEl.addEventListener('input', function () {
            state.searchQuery = this.value;
            updateClearBtnVisibility();
            renderCatalog();
        });
    }

    if (searchClearEl && searchInputEl) {
        searchClearEl.addEventListener('click', function () {
            searchInputEl.value = '';
            state.searchQuery = '';
            updateClearBtnVisibility();
            renderCatalog();
            searchInputEl.focus();
        });
    }

    // Delegated Watch on Website clicks & thumbnail activation
    catalogContainerEl.addEventListener('click', function (e) {
        const watchBtn = e.target.closest('[data-action="watch"]');
        const thumbTrigger = e.target.closest('[data-watch-trigger="true"]');
        const trigger = watchBtn || thumbTrigger;
        if (!trigger) return;
        openVideoModal(trigger);
    });

    catalogContainerEl.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const thumbTrigger = e.target.closest('[data-watch-trigger="true"]');
        if (!thumbTrigger) return;
        e.preventDefault();
        openVideoModal(thumbTrigger);
    });

    // Modal close events
    if (playerCloseEl) {
        playerCloseEl.addEventListener('click', closeVideoModal);
    }

    if (playerModalEl) {
        playerModalEl.addEventListener('click', function (e) {
            if (e.target === playerModalEl) {
                closeVideoModal();
            }
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeVideoModal();
        }
    });

    // Boot
    initStreamFromUrl();
    renderStreamFilterTabs();
    renderClassFilterRow();
    updateClearBtnVisibility();
    renderCatalog();

    if (window.location.hash && window.location.hash.indexOf('#stream-') === 0) {
        const hashTarget = document.querySelector(window.location.hash);
        if (hashTarget) {
            setTimeout(function () {
                hashTarget.scrollIntoView({ behavior: 'auto', block: 'start' });
                window.dispatchEvent(new Event('scroll'));
            }, 60);
        }
    }
});
