/**
 * إعدادات الربط السحابي (Supabase) لمعهد ابن سينا ثقة
 * لا تضع service_role key أو كلمات مرور سرية هنا.
 */
window.IBN_SINA_CONFIG = {
    SUPABASE_URL: "https://ibrvynrisptozpalbwtg.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_gKK1VKjkcqCgiPbro4PGXw_4LM0O4x3",
    STORAGE_BUCKET: "institute-media",
    AUTH_EMAILS: {
        "بن سينا 2026": "mahmoudeltantawy362@gmail.com",
        "ابن سينا ثقة": "trainee@ibnsina2026.local"
    },
    DEFAULT_DOCTORS: [
        { id: "doc-1", name: "الأستاذ عبد الفتاح داود", title: "مدير مركز ابن سينا ثقة", specialty: "إدارة المعهد", bio: "", photo_url: "", is_management: true, display_order: 1, is_visible: true },
        { id: "doc-2", name: "الدكتور محمد حبور", title: "دكتور ومحاضر", specialty: "أساسيات التمريض", bio: "", photo_url: "", is_management: false, display_order: 2, is_visible: true },
        { id: "doc-3", name: "الدكتور علي صلاح", title: "دكتور ومحاضر", specialty: "المصطلحات الطبية", bio: "", photo_url: "", is_management: false, display_order: 3, is_visible: true },
        { id: "doc-4", name: "الدكتور محمود الطنطاوي", title: "دكتور ومحاضر", specialty: "الحاسب الآلي", bio: "", photo_url: "", is_management: false, display_order: 4, is_visible: true },
        { id: "doc-5", name: "الدكتورة سمر دويدار", title: "دكتورة ومحاضرة", specialty: "الإسعافات الأولية", bio: "", photo_url: "", is_management: false, display_order: 5, is_visible: true },
        { id: "doc-6", name: "الدكتور محمد الأقداحي", title: "دكتور ومحاضر", specialty: "التحاليل الطبية", bio: "", photo_url: "", is_management: false, display_order: 6, is_visible: true }
    ],
    DEFAULT_SUBJECTS: [
        { id: "sub-1", name: "أساسيات التمريض", course_level: "الفرقة الأولى", doctor_id: "doc-2", description: "", display_order: 1, is_visible: true },
        { id: "sub-2", name: "المصطلحات الطبية", course_level: "الفرقة الأولى", doctor_id: "doc-3", description: "", display_order: 2, is_visible: true },
        { id: "sub-3", name: "الحاسب الآلي", course_level: "الفرقة الأولى", doctor_id: "doc-4", description: "", display_order: 3, is_visible: true },
        { id: "sub-4", name: "الإسعافات الأولية", course_level: "الفرقة الأولى", doctor_id: "doc-5", description: "", display_order: 4, is_visible: true },
        { id: "sub-5", name: "التحاليل الطبية", course_level: "الفرقة الأولى", doctor_id: "doc-6", description: "", display_order: 5, is_visible: true }
    ],
    DEFAULT_ANNOUNCEMENTS: [
        { id: "ann-1", title: "مرحبًا بكم في معهد ابن سينا ثقة", body: "هذه البوابة مخصصة للمتدربين لمتابعة المحاضرات المصورة وملفات PDF والملازم والمراجعات النهائية ونتائج القبول.", is_pinned: true, is_published: true, created_at: new Date().toISOString() }
    ]
};

window.IbnSinaStore = (function() {
    const LOCAL_KEY = "ibnsina_unified_db_v3";
    let sbClient = null;
    let isCloud = false;

    function init() {
        const cfg = window.IBN_SINA_CONFIG;
        if (cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase) {
            sbClient = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
            isCloud = true;
        }
        if (!localStorage.getItem(LOCAL_KEY)) {
            const seed = {
                doctors: cfg.DEFAULT_DOCTORS,
                subjects: cfg.DEFAULT_SUBJECTS,
                contents: [],
                announcements: cfg.DEFAULT_ANNOUNCEMENTS,
                registration_requests: [],
                admission_results: []
            };
            localStorage.setItem(LOCAL_KEY, JSON.stringify(seed));
        }
        return { isCloud, sbClient };
    }

    function readLocal() {
        try {
            const d = JSON.parse(localStorage.getItem(LOCAL_KEY) || "{}");
            return {
                doctors: d.doctors || [],
                subjects: d.subjects || [],
                contents: d.contents || [],
                announcements: d.announcements || [],
                registration_requests: d.registration_requests || [],
                admission_results: d.admission_results || []
            };
        } catch (e) {
            return { doctors: [], subjects: [], contents: [], announcements: [], registration_requests: [], admission_results: [] };
        }
    }

    function writeLocal(data) {
        localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
    }

    function mapEmail(username) {
        const cfg = window.IBN_SINA_CONFIG;
        return cfg.AUTH_EMAILS[username.trim()] || username.trim();
    }

    function maskNationalId(nid) {
        const s = String(nid || '').trim();
        if (s.length !== 14) return 'غير متوفر';
        return s.slice(0, 3) + '********' + s.slice(-3);
    }

    return { init, isCloud: () => isCloud, getClient: () => sbClient, readLocal, writeLocal, mapEmail, maskNationalId, LOCAL_KEY };
})();
