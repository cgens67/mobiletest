import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDocs, collection, onSnapshot, deleteDoc, addDoc } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

// ==========================================
// FIREBASE INITIALIZATION & SAFETY CONTAINER
// ==========================================
let app, auth, db;
const firebaseConfig = {
    apiKey: "AIzaSyBz0OfcaW50Ug7omcs-U_WSIo0BjdVKZdI",
    authDomain: "studentlist2026.firebaseapp.com",
    projectId: "studentlist2026",
    storageBucket: "studentlist2026.firebasestorage.app",
    messagingSenderId: "867205730183",
    appId: "1:867205730183:web:534666800bc7b2513fcd22"
};

try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    window.db = db;
} catch (error) {
    console.error("Firebase config initialization was system bypassed, entering local storage state engine mode:", error);
}

// ==========================================
// TRANSLATION SYSTEM RESOURCES (EN / CN)
// ==========================================
const LANGUAGES = {
    en: {
        title: "Student Allocations",
        date: "2026 ALLOCATION ROSTER",
        search: "Search student by name or ID...",
        filter: "Filter",
        menuStats: "Roster Analytics",
        menuAdmin: "Classroom Config",
        menuThemes: "Theme Settings",
        menuFeedback: "Feedback & Help",
        menuDoodle: "Screen Doodle",
        menuAbout: "About App",
        menuLogout: "Lock App Database",
        activeUser: "ACTIVATED REP",
        sessionDb: "Roster Snapshot Database",
        statsTitle: "Roster Metrics",
        statsSub: "Interactive distributions charts",
        adminTitle: "Config Master",
        themeTitle: "Display & Theme",
        themeSub: "Colors, layout preferences and clock",
        feedbackTitle: "App Feedback",
        feedbackSub: "Rate your experiences, submit suggestions",
        feedbackComments: "SUGGESTIONS / ERROR REPORTING",
        aboutTitle: "System Overview",
        aboutSub: "Student list allocations build",
        faqTitle: "FAQ System Guide",
        faqSub: "Collapsed knowledge items helper",
        emptyMsg: "No student rosters match specified filter choices.",
        noticeTitle: "Class Advisory",
        teacherClass: "CLASSROOM TEAM",
        assistantClass: "DUTY ASSISTANT",
        welcomeTitle: "Roster Upgrade",
        welcomeIntro: "System enhancements added in this version compile:",
        logoutTitle: "Exit Database?",
        logoutIntro: "Confirm locks to protect credentials.",
        genericTitle: "Perform action?",
        genericIntro: "Check indicators before verifying system action.",
        shareTitle: "Student Allocation",
        shareSub: "Roster Card Export Information",
        lblResetFilters: "Reset Active Filters",
        classGroupText: "Select Class Group",
        gradeLevelText: "Filter Grade Level",
        saveBtn: "Commit Student Entry",
        resetBtn: "Reset",
        finConfigBtn: "Finish Config",
        applyBtn: "Apply Settings",
        dismissBtn: "Dismiss Info",
        unlockedMsg: "Database unlocked successfully!",
        incorrectPassMsg: "Incorrect passcode, try again",
        addedMsg: "Student record added!",
        deletedMsg: "Student record removed!",
        modifiedMsg: "Roster modified!",
        copiedMsg: "Copied to clipboard!",
        exitYes: "Yes, Lock",
        exitNo: "Cancel",
        authIntro: "Verify credentials below to unlock current interactive classroom duty and placement lists.",
        authWelcome: "Student Allocations",
        authUnlockBtn: "Unlock Records",
        authSignupBtn: "Sign Up as Classroom Rep",
        feedbackSubBtn: "Submit Representative Review",
        faqBtn: "Understand Guide",
        classNoticeVal: "Classroom activities are operating on regular 2026 periods. Head coaches should verify presence.",
        clockLabel: "INTEGRITY TIME"
    },
    cn: {
        title: "学校学生分配明细",
        date: "2026年分配名册总览",
        search: "按学生姓名或ID搜索...",
        filter: "高级筛选",
        menuStats: "名册数据分析",
        menuAdmin: "班级参数配置",
        menuThemes: "显示与主题设置",
        menuFeedback: "代表反馈与帮助",
        menuDoodle: "屏幕涂鸦画布",
        menuAbout: "关于此应用",
        menuLogout: "锁定系统数据库",
        activeUser: "当前登录负责人",
        sessionDb: "排班管理配置数据库",
        statsTitle: "分配名册统计",
        statsSub: "可视化直观分布图表",
        adminTitle: "全局管理控制台",
        themeTitle: "页面显示主题",
        themeSub: "更改颜色搭配、布局模式和时钟",
        feedbackTitle: "系统反馈中心",
        feedbackSub: "对我们的系统评分并发表您的建议",
        feedbackComments: "改善意见与错误日志提交",
        aboutTitle: "系统信息摘要",
        aboutSub: "学校名册排班系统构建详情",
        faqTitle: "系统使用FAQ指南",
        faqSub: "收起/展开常见疑问及解决办法",
        emptyMsg: "当前筛选条件下没有对应的学生记录。",
        noticeTitle: "今日班级公告栏",
        teacherClass: "班级主责教练团队",
        assistantClass: "当日值班助教团队",
        welcomeTitle: "系统版本升级公告",
        welcomeIntro: "我们在本重构版本中更新了以下功能:",
        logoutTitle: "锁定当前数据库?",
        logoutIntro: "请确认是否登出当前负责账号并锁定本地视图。",
        genericTitle: "确认执行该操作?",
        genericIntro: "验证数据库写入冲突，确认无误后请继续。",
        shareTitle: "学生记录卡片",
        shareSub: "名册条目导出名册视觉信息",
        lblResetFilters: "重置所有筛选器",
        classGroupText: "选择目标班级群组",
        gradeLevelText: "筛选就读年级阶段",
        saveBtn: "提交并同步记录",
        resetBtn: "重填",
        finConfigBtn: "完成参数配置",
        applyBtn: "保存并应用",
        dismissBtn: "已知晓",
        unlockedMsg: "名册数据库解锁成功!",
        incorrectPassMsg: "安全验证码错误，请重新输入",
        addedMsg: "学生记录添加并同步成功!",
        deletedMsg: "学生记录已成功移除!",
        modifiedMsg: "排班条目已更改!",
        copiedMsg: "已成功复制到剪贴板!",
        exitYes: "确认锁定",
        exitNo: "返回",
        authIntro: "请输入负责人安全凭证，以开启2026年班级值班管理和教务分配视图。",
        authWelcome: "教务学生值班分配系统",
        authUnlockBtn: "解锁数据库",
        authSignupBtn: "注册为班级代表",
        feedbackSubBtn: "提交意见卡片",
        faqBtn: "阅读完毕并返回",
        classNoticeVal: "今日教务管理常规运行。各主责教练及值班助教请对照下方列表点名落实到位。",
        clockLabel: "系统校验时间"
    }
};

// ==========================================
// STATE MANAGEMENT REPOSITORY
// ==========================================
let currentLang = localStorage.getItem("app_lang") || "en";
let currentTheme = localStorage.getItem("app_theme_p") || "afternoon";
let userAuthenticated = false;
let sessionUserEmail = null;
let activeStudents = [];
let bookmarks = JSON.parse(localStorage.getItem("app_bookmarks")) || [];
let viewMode = localStorage.getItem("app_view_mode") || "grid"; // grid, list
let resetBarShowing = false;
let glassEffectsOn = localStorage.getItem("cfg_glass") !== "false";
let dutyRailOn = localStorage.getItem("cfg_duty_rail") !== "false";
let lagReductionOn = localStorage.getItem("cfg_lag_red") === "true";
let betaLayoutOn = localStorage.getItem("cfg_beta_layout") === "true";

// Filter variables
let filterClass = "all_classes";
let filterLevel = "all_levels";
let filterPeriod = "all_periods";
let searchQuery = "";

// Doodle sketching variables
let isDrawing = false;
let doodleMode = false;
let lastX = 0;
let lastY = 0;
let doodleColor = "#000000";
let doodleLineWidth = 3;

// ==========================================
// FALLBACK OFFLINE STUDENT RECOVERY LOGS
// ==========================================
const BASE_STUDENTS = [
    { id: "S1001", name: "Liam Cooper", nameCN: "库铂·利亚姆", classGroup: "Class A", gradeLevel: "Grade 1", periods: ["morning_duty", "lunch_duty"] },
    { id: "S1002", name: "Emma Watson", nameCN: "沃森·艾玛", classGroup: "Class A", gradeLevel: "Grade 2", periods: ["recess_duty"] },
    { id: "S1003", name: "Ethan Hunt", nameCN: "亨特·伊森", classGroup: "Class B", gradeLevel: "Grade 1", periods: ["lunch_duty", "afternoon_duty"] },
    { id: "S1004", name: "Sophia Loren", nameCN: "罗兰·索菲亚", classGroup: "Class B", gradeLevel: "Grade 3", periods: ["morning_duty", "afternoon_duty"] },
    { id: "S1005", name: "Noah Carter", nameCN: "卡特·诺亚", classGroup: "Class C", gradeLevel: "Grade 2", periods: ["recess_duty", "lunch_duty"] },
    { id: "S1006", name: "Mia Alvarez", nameCN: "阿尔瓦雷斯·米娅", classGroup: "Class C", gradeLevel: "Grade 3", periods: ["morning_duty"] }
];

const TEACHERS = {
    "Class A": { primary: "Coach Marcus Aurelius / 麦克斯·奥勒留", assistant: "Assoc. Peter Parker / 彼得·帕克" },
    "Class B": { primary: "Coach Minerva McGonagall / 麦格教授 ", assistant: "Assoc. Bruce Wayne / 布鲁斯·韦恩" },
    "Class C": { primary: "Coach Charles Xavier / 查尔斯·泽维尔", assistant: "Assoc. Clark Kent / 克拉克·肯特" }
};

// ==========================================
// UI LOCALIZATION COMPILER ENGINE
// ==========================================
function compileLocalization() {
    const r = LANGUAGES[currentLang];
    
    // Header
    document.getElementById("iosMainTitle").textContent = r.title;
    document.getElementById("currentDateText").textContent = r.date;
    document.getElementById("studentSearchField").placeholder = r.search;
    document.getElementById("btnFilterLabel").textContent = r.filter;
    
    // Bottom Menu Panels
    document.getElementById("lblMainMenuTitle").textContent = r.title;
    document.getElementById("lblMenuStats").textContent = r.menuStats;
    document.getElementById("lblMenuAdmin").textContent = r.menuAdmin;
    document.getElementById("lblMenuThemes").textContent = r.menuThemes;
    document.getElementById("lblMenuFeedback").textContent = r.menuFeedback;
    document.getElementById("lblMenuDoodle").textContent = r.menuDoodle;
    document.getElementById("lblMenuAbout").textContent = r.menuAbout;
    document.getElementById("lblMenuLogout").textContent = r.menuLogout;

    // Notice Board & Teacher details headers
    document.getElementById("lblNoticeTitle").textContent = r.noticeTitle;
    document.getElementById("noticeBannerContent").textContent = r.classNoticeVal;
    document.getElementById("lblTeacherClass").textContent = r.teacherClass;
    document.getElementById("lblAssistantClass").textContent = r.assistantClass;

    // Filter sub headers
    document.getElementById("lblFilterClass").textContent = r.classGroupText;
    document.getElementById("lblFilterLevel").textContent = r.gradeLevelText;
    document.getElementById("lblResetFilters").textContent = r.lblResetFilters;

    // Auth screen elements
    document.getElementById("lblAuthWelcome").textContent = r.authWelcome;
    document.getElementById("lblAuthIntro").textContent = r.authIntro;
    document.getElementById("authEmailInput").placeholder = currentLang === "en" ? "Advisor email/user..." : "管理员邮箱账号...";
    document.getElementById("authPasswordInput").placeholder = currentLang === "en" ? "Security access passcode..." : "系统校验秘钥...";
    document.getElementById("btnAuthProceed").textContent = r.authUnlockBtn;
    document.getElementById("btnAuthSwitch").textContent = r.authSignupBtn;

    // Profile card elements
    document.getElementById("lblProfTitle").textContent = r.activeUser;
    document.getElementById("lblActiveUser").textContent = r.activeUser;
    document.getElementById("lblSessionDb").textContent = r.sessionDb;
    document.getElementById("btnProfileSignOut").innerHTML = `<span class="material-icons-round" style="font-size:16px; vertical-align:middle; margin-right:6px;">power_settings_new</span>${r.menuLogout}`;

    // Stats card elements
    document.getElementById("lblStatsTitle").textContent = r.statsTitle;
    document.getElementById("lblStatsSub").textContent = r.statsSub;
    document.getElementById("btnStatsClose").textContent = currentLang === "en" ? "Close Metrics" : "关闭统计分析";
    document.getElementById("btnStatsListView").textContent = currentLang === "en" ? "Distributions" : "人员比率分布";
    document.getElementById("btnStatsMapView").textContent = currentLang === "en" ? "Placement Map" : "多平面点状图";

    // Admin Config elements
    document.getElementById("lblAdminTitle").textContent = r.adminTitle;
    document.getElementById("admStudentName").placeholder = currentLang === "en" ? "Liam Smith..." : "例如: 利亚姆·史密斯...";
    document.getElementById("admStudentNameCN").placeholder = currentLang === "en" ? "e.g. 李翰林..." : "例如: 李翰林...";
    document.getElementById("admStudentID").placeholder = currentLang === "en" ? "e.g. S1025..." : "例如: S1025...";
    document.getElementById("btnAdminSave").textContent = r.saveBtn;
    document.getElementById("btnAdminClearInputs").textContent = r.resetBtn;
    document.getElementById("btnAdminClose").textContent = r.finConfigBtn;
    document.getElementById("btnAdminTabEdit").textContent = currentLang === "en" ? "Add / Update" : "增加并编辑排班";
    document.getElementById("btnAdminTabAudit").textContent = currentLang === "en" ? "Roster Auditing" : "值班操作审计";

    // Themes screen elements
    document.getElementById("lblThemeTitle").textContent = r.themeTitle;
    document.getElementById("lblThemeSub").textContent = r.themeSub;
    document.getElementById("lblRealtimeClock").textContent = r.clockLabel;
    document.getElementById("btnThemeClose").textContent = r.applyBtn;
    document.getElementById("lblPrefGlass").textContent = currentLang === "en" ? "Glassmorphism Stylings" : "磨砂液态玻璃微动效";
    document.getElementById("lblPrefDuty").textContent = currentLang === "en" ? "Period Duty Roster Rail" : "显示横向排班值日轨道";
    document.getElementById("lblPrefLag").textContent = currentLang === "en" ? "Low Performance optimization" : "低性能低能耗防卡顿优化";
    document.getElementById("lblPrefBeta").textContent = currentLang === "en" ? "Grid Redesign (Beta)" : "极简网格信息卡片布局 (测试)";

    // Feedback screen elements
    document.getElementById("lblFeedbackTitle").textContent = r.feedbackTitle;
    document.getElementById("txtFeedbackCommentsInput").placeholder = currentLang === "en" ? "Type feedback comments here..." : "请在此键入您的意见建议反馈内容...";
    document.getElementById("btnFeedbackSend").textContent = r.feedbackSubBtn;
    document.getElementById("btnFeedbackClose").textContent = currentLang === "en" ? "Skip Settings" : "跳过暂不提交";

    // About screen elements
    document.getElementById("lblAboutTitle").textContent = r.aboutTitle;
    document.getElementById("lblAboutSub").textContent = r.aboutSub;
    document.getElementById("lblAboutChangeHeader").textContent = currentLang === "en" ? "Revision changelog details:" : "教务系统版本更新内容总结:";
    document.getElementById("btnAboutClose").textContent = r.dismissBtn;

    // FAQ elements
    document.getElementById("lblFaqTitle").textContent = r.faqTitle;
    document.getElementById("lblFaqSub").textContent = r.faqSub;
    document.getElementById("btnFaqClose").textContent = r.faqBtn;

    // Dialog Overlays Yes No Confirmations
    document.getElementById("lblUpdateTitle").textContent = r.welcomeTitle;
    document.getElementById("btnUpdateIntroProceed").textContent = currentLang === "en" ? "Explore Features" : "进入分配页面";
    document.getElementById("lblLogoutConfirmTitle").textContent = r.logoutTitle;
    document.getElementById("lblLogoutConfirmIntro").textContent = r.logoutIntro;
    document.getElementById("btnConfirmExitYes").textContent = r.exitYes;
    document.getElementById("btnConfirmExitNo").textContent = r.exitNo;

    // Share Card details
    document.getElementById("lblShareCardTitle").textContent = r.shareTitle;
    document.getElementById("lblShareCardSub").textContent = r.shareSub;
    document.getElementById("lblShareClass").textContent = currentLang === "en" ? "STUDENT CLASS" : "分配班级组";
    document.getElementById("lblShareLevel").textContent = currentLang === "en" ? "GRADE LEVEL" : "分配阶段级别";
    document.getElementById("btnShareCardClose").textContent = currentLang === "en" ? "Close Export" : "关闭信息卡片";

    // Regenerate list
    renderStudentsList();
}

// ==========================================
// TOAST NOTIFICATIONS MANAGER
// ==========================================
function spawnToast(message, isError = false) {
    const container = document.getElementById("toastContainer");
    
    const toast = document.createElement("div");
    toast.className = "toast";
    
    const iconName = isError ? "error_outline" : "check_circle_outline";
    const iconColor = isError ? "#FF3B30" : "#34C759";
    
    toast.innerHTML = `
        <span class="material-icons-round" style="color:${iconColor};">${iconName}</span>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Trigger slide-up frame
    setTimeout(() => {
        toast.classList.add("show");
    }, 50);
    
    // Tear down toast
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// ==========================================
// THEMES & INTERFACE ENGINE
// ==========================================
function configureThemes() {
    // Background Preset
    document.body.className = `bg-${currentTheme}`;
    document.querySelectorAll(".theme-card").forEach(card => {
        card.classList.toggle("active", card.getAttribute("data-bg") === currentTheme);
    });

    // Glass effects
    document.body.classList.toggle("no-glass", !glassEffectsOn);
    const btnGlass = document.getElementById("btnToggleGlassEffects");
    btnGlass.classList.toggle("active", glassEffectsOn);
    btnGlass.querySelector("span").style.transform = glassEffectsOn ? "translateX(10px)" : "translateX(-10px)";

    // Duty Period rail
    const dutyRail = document.getElementById("dutyRosterPeriodRail");
    dutyRail.classList.toggle("collapsed", !dutyRailOn);
    const btnDuty = document.getElementById("btnToggleDutyRail");
    btnDuty.classList.toggle("active", dutyRailOn);
    btnDuty.querySelector("span").style.transform = dutyRailOn ? "translateX(10px)" : "translateX(-10px)";

    // Lag reduction 
    document.body.classList.toggle("no-lag-mode", lagReductionOn);
    const btnLag = document.getElementById("btnToggleLagReduction");
    btnLag.classList.toggle("active", lagReductionOn);
    btnLag.querySelector("span").style.transform = lagReductionOn ? "translateX(10px)" : "translateX(-10px)";

    // Beta Layout
    document.body.classList.toggle("bg-beta", betaLayoutOn);
    const btnBeta = document.getElementById("btnToggleBetaLayout");
    btnBeta.classList.toggle("active", betaLayoutOn);
    btnBeta.querySelector("span").style.transform = betaLayoutOn ? "translateX(10px)" : "translateX(-10px)";

    // Force Render Update
    renderStudentsList();
}

// ==========================================
// CLOCK CALCULATION MODULE
// ==========================================
function tickTockClock() {
    const clockLabel = document.getElementById("themeClockDisplay");
    if (!clockLabel) return;
    
    const now = new Date();
    clockLabel.textContent = now.toLocaleTimeString("en-US", { hour12: true });
}
setInterval(tickTockClock, 1000);

// ==========================================
// RENDER STUDENTS LIST GRID VIEW
// ==========================================
function renderStudentsList() {
    const root = document.getElementById("studentCellRoot");
    const labelEmpty = document.getElementById("lblListEmptyMsg");
    
    // Clear list but preserve empty element
    Array.from(root.children).forEach(child => {
        if (child !== labelEmpty) child.remove();
    });

    // Apply active filter chain
    let filtered = [...activeStudents];

    // Search query match (Student name OR Student ID)
    if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(s => 
            s.name.toLowerCase().includes(q) || 
            (s.nameCN && s.nameCN.toLowerCase().includes(q)) || 
            s.id.toLowerCase().includes(q)
        );
    }

    // Class selection filter check
    if (filterClass !== "all_classes") {
        filtered = filtered.filter(s => s.classGroup === filterClass);
    }

    // Grade Level scope filter check
    if (filterLevel !== "all_levels") {
        filtered = filtered.filter(s => s.gradeLevel === filterLevel);
    }

    // Duty interval period filter check
    if (filterPeriod !== "all_periods") {
        filtered = filtered.filter(s => s.periods && s.periods.includes(filterPeriod));
    }

    document.getElementById("studentCountPill").textContent = filtered.length;

    if (filtered.length === 0) {
        labelEmpty.style.display = "block";
        labelEmpty.textContent = LANGUAGES[currentLang].emptyMsg;
        return;
    }

    labelEmpty.style.display = "none";

    // Setup active Teacher and assistant details
    updateTeacherCard();

    // Render cells
    filtered.forEach((student, index) => {
        const cell = document.createElement("div");
        cell.className = "ios-cell";
        cell.setAttribute("data-sid", student.id);
        
        // Setup individual entrance micro animation delays
        if (!lagReductionOn) {
            cell.style.animationDelay = `${index * 0.04}s`;
        } else {
            cell.style.animation = "none";
            cell.style.opacity = "1";
            cell.style.transform = "none";
        }

        // Get initials for Avatar
        const initials = student.name.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
        
        // Pick custom color class based on student ID to preserve color identity
        const charCode = student.id.charCodeAt(student.id.length - 1) || 0;
        const colorPresets = ["Biru", "Hijau", "Kuning", "Merah", "Perang", "Ungu"];
        const chosenColor = colorPresets[charCode % colorPresets.length];

        // Is bookmarked/flagged?
        const isFaved = bookmarks.includes(student.id);

        cell.innerHTML = `
            <div class="avatar av-${chosenColor}">${initials}</div>
            <div class="cell-content">
                <div class="name-txt">${currentLang === "en" ? student.name : (student.nameCN || student.name)}</div>
                <div class="sub-txt">${student.id} &bull; ${student.classGroup} &bull; ${student.gradeLevel}</div>
            </div>
            <span class="material-icons-round fav-badge ${isFaved ? 'show' : ''}">favorite</span>
            <div class="status-group">
                <span class="material-icons-round chevron">chevron_right</span>
            </div>
        `;

        // Register Touch events
        cell.addEventListener("click", () => handleStudentCellPress(student));
        cell.addEventListener("contextmenu", (e) => {
            e.preventDefault();
            handleStudentCellLongPress(student, e);
        });

        // Long press handling on mobile
        let touchTimer;
        cell.addEventListener("touchstart", (e) => {
            touchTimer = setTimeout(() => {
                handleStudentCellLongPress(student, e.touches[0]);
            }, 600);
        });
        cell.addEventListener("touchend", () => clearTimeout(touchTimer));
        cell.addEventListener("touchmove", () => clearTimeout(touchTimer));

        root.appendChild(cell);
    });
}

// ==========================================
// TEACHER CARD RENDERING DETAILS 
// ==========================================
function updateTeacherCard() {
    const card = document.getElementById("teacherDetailsCard");
    const primaryLabel = document.getElementById("teacherNamesLabel");
    const assistantLabel = document.getElementById("assistantNamesLabel");

    if (filterClass !== "all_classes") {
        card.classList.add("show");
        const match = TEACHERS[filterClass] || { primary: "No Coach assigned / 暂无主责教练", assistant: "No assistant assigned / 暂无值日助教" };
        primaryLabel.textContent = match.primary;
        assistantLabel.textContent = match.assistant;
    } else {
        card.classList.remove("show");
    }
}

// ==========================================
// STUDENT SELECTION TRIGGERS (SINGLE TAP)
// ==========================================
function handleStudentCellPress(student) {
    // Load data and show visual Share export card
    document.getElementById("shareCardName").textContent = student.name;
    document.getElementById("shareCardID").textContent = student.id;
    document.getElementById("shareCardClassVal").textContent = student.classGroup;
    document.getElementById("shareCardLevelVal").textContent = student.gradeLevel;

    const initials = student.name.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
    document.getElementById("shareCardAvatar").textContent = initials;

    const modal = document.getElementById("shareCardContainer");
    modal.style.display = "flex";
    modal.style.opacity = "0";
    setTimeout(() => {
        modal.style.opacity = "1";
    }, 50);
}

// ==========================================
// LONG PRESS / CONTEXT ACTIONS OVERLAYS
// ==========================================
let activeContextSid = null;
function handleStudentCellLongPress(student, event) {
    if (doodleMode) return; // Drawing overrides long press

    activeContextSid = student.id;
    document.getElementById("ctxHeader").textContent = `${student.name} (${student.id})`;
    
    // Check bookmark selection
    const isFaved = bookmarks.includes(student.id);
    const favLabel = document.getElementById("lblCtxFav");
    const favIcon = document.getElementById("lblCtxFavIcon");
    
    if (isFaved) {
        favLabel.textContent = currentLang === "en" ? "Unflag bookmark" : "取消特别关注";
        favIcon.textContent = "favorite";
    } else {
        favLabel.textContent = currentLang === "en" ? "Bookmark / Flag" : "设为特别关注";
        favIcon.textContent = "favorite_border";
    }

    // Toggle management edit/delete buttons if admin rep is active
    document.getElementById("btnCtxEdit").style.display = userAuthenticated ? "flex" : "none";
    document.getElementById("btnCtxDelete").style.display = userAuthenticated ? "flex" : "none";

    const backdrop = document.getElementById("ctxBackdrop");
    const menu = document.getElementById("ctxMenu");
    
    backdrop.classList.add("active");
    
    // Position menu near touch event or mouse coords
    let x = event.clientX || 100;
    let y = event.clientY || 100;

    // Boundary check so window doesn't go offscreen
    const menuWidth = 250;
    const menuHeight = 280;
    if (x + menuWidth > window.innerWidth) x = window.innerWidth - menuWidth - 20;
    if (y + menuHeight > window.innerHeight) y = window.innerHeight - menuHeight - 20;
    if (x < 10) x = 10;
    if (y < 10) y = 10;

    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    menu.style.bottom = "auto";
}

// ==========================================
// STATISTICS RENDER CHARTS
// ==========================================
function updateAnalyticsDashboard() {
    // Counts groups distribution
    const counts = {};
    activeStudents.forEach(s => {
        const key = s.classGroup || "Unallocated";
        counts[key] = (counts[key] || 0) + 1;
    });

    const isChartEmpty = activeStudents.length === 0;
    const chartContainer = document.getElementById("statsListContainer");
    
    if (isChartEmpty) {
        chartContainer.classList.add("is-empty");
        document.getElementById("statsListCol").innerHTML = `
            <div class="stats-empty-state-card">
                <span class="material-icons-round stats-empty-icon">analytics</span>
                <h4 class="stats-empty-title">${currentLang === "en" ? "No Statistics Available" : "暂无关系统统计数据"}</h4>
                <p class="stats-empty-sub">${currentLang === "en" ? " Roster entries must be imported first." : "在控制台添加并配置学生排班记录后，即可在此查看分配指数比率。"}</p>
            </div>
        `;
        document.getElementById("statsPieChart").style.opacity = "0";
        document.getElementById("chartLegendGrid").innerHTML = "";
        return;
    }

    chartContainer.classList.remove("is-empty");
    document.getElementById("statsPieChart").style.opacity = "1";

    const labels = Object.keys(counts);
    const dataValues = Object.values(counts);
    const colors = ["#007AFF", "#34C759", "#FF9500", "#FF3B30", "#AF52DE", "#FF2D55"];

    // Make CSS Conic gradient for pie chart
    let total = dataValues.reduce((a, b) => a + b, 0);
    let cumulativePercent = 0;
    
    const gradientSegments = dataValues.map((val, idx) => {
        const percentage = (val / total) * 100;
        const color = colors[idx % colors.length];
        const nextPercent = cumulativePercent + percentage;
        const seg = `${color} ${cumulativePercent}% ${nextPercent}%`;
        cumulativePercent = nextPercent;
        return seg;
    });

    const pie = document.getElementById("statsPieChart");
    pie.style.background = `conic-gradient(${gradientSegments.join(", ")})`;
    
    // Scale-up animate
    setTimeout(() => {
        pie.style.transform = "scale(1) rotate(0deg)";
    }, 100);

    // Legend Grid
    const legendGrid = document.getElementById("chartLegendGrid");
    legendGrid.innerHTML = "";
    labels.forEach((lbl, idx) => {
        const percent = Math.round((counts[lbl] / total) * 100);
        const item = document.createElement("div");
        item.className = "legend-item";
        item.style.animationDelay = `${idx * 0.05}s`;
        item.innerHTML = `
            <span class="legend-dot" style="background:${colors[idx % colors.length]};"></span>
            <span>${lbl} (${percent}%)</span>
        `;
        legendGrid.appendChild(item);
    });

    // Detailed List of stats rows
    const listCol = document.getElementById("statsListCol");
    listCol.innerHTML = `
        <h4 style="margin:0 0 16px 0; font-size:15px; font-weight:700;">${currentLang === "en" ? "Placement index" : "班级分配指标度量"}</h4>
    `;

    labels.forEach((lbl, idx) => {
        const count = counts[lbl];
        const pct = Math.round((count / total) * 100);
        const row = document.createElement("div");
        row.className = "stat-row-new";
        
        row.innerHTML = `
            <span class="stat-row-label">${lbl}</span>
            <div class="stat-progress-thick">
                <div class="stat-fill-thick" style="width:0%; background:${colors[idx % colors.length]};"></div>
            </div>
            <span class="stat-count-bold">${count}</span>
        `;
        listCol.appendChild(row);

        // Animate progress fill thick rows
        setTimeout(() => {
            row.querySelector(".stat-fill-thick").style.width = `${pct}%`;
        }, 150);
    });

    // Build placement Map bubble counts
    const mapRoot = document.getElementById("statsMap");
    mapRoot.innerHTML = "";
    labels.forEach((lbl, idx) => {
        const bubble = document.createElement("div");
        bubble.className = "bubble";
        
        const count = counts[lbl];
        const diameter = 70 + (count / total) * 40;
        const color = colors[idx % colors.length];

        bubble.style.width = `${diameter}px`;
        bubble.style.height = `${diameter}px`;
        bubble.style.borderColor = color;
        bubble.style.boxShadow = `0 4px 14px ${color}1c`;

        bubble.innerHTML = `
            <span class="b-count" style="color:${color};">${count}</span>
            <span class="b-label" style="color:${color};">${lbl}</span>
        `;
        mapRoot.appendChild(bubble);
    });
}

// ==========================================
// CUSTOM DROP-DOWN MENUS BUILDER
// ==========================================
function configureCustomSelects() {
    const classes = ["Class A", "Class B", "Class C"];
    const levels = ["Grade 1", "Grade 2", "Grade 3"];

    // Admin Group Select
    const admClassHeader = document.getElementById("admClassHeader");
    const admClassDropdown = document.getElementById("admClassDropdown");
    const admClassSelectedText = document.getElementById("admClassSelectedText");

    admClassDropdown.innerHTML = "";
    classes.forEach(c => {
        const option = document.createElement("div");
        option.className = "custom-option";
        option.textContent = c;
        option.addEventListener("click", () => {
            admClassSelectedText.textContent = c;
            admClassDropdown.classList.remove("show");
            document.getElementById("admClassSelectContainer").classList.remove("active-select");
        });
        admClassDropdown.appendChild(option);
    });

    admClassHeader.addEventListener("click", (e) => {
        e.stopPropagation();
        admClassDropdown.classList.toggle("show");
        document.getElementById("admClassSelectContainer").classList.toggle("active-select");
    });

    // Admin Level Select
    const admLevelHeader = document.getElementById("admLevelHeader");
    const admLevelDropdown = document.getElementById("admLevelDropdown");
    const admLevelSelectedText = document.getElementById("admLevelSelectedText");

    admLevelDropdown.innerHTML = "";
    levels.forEach(lvl => {
        const option = document.createElement("div");
        option.className = "custom-option";
        option.textContent = lvl;
        option.addEventListener("click", () => {
            admLevelSelectedText.textContent = lvl;
            admLevelDropdown.classList.remove("show");
            document.getElementById("admLevelSelectContainer").classList.remove("active-select");
        });
        admLevelDropdown.appendChild(option);
    });

    admLevelHeader.addEventListener("click", (e) => {
        e.stopPropagation();
        admLevelDropdown.classList.toggle("show");
        document.getElementById("admLevelSelectContainer").classList.toggle("active-select");
    });

    // Globals Click to dismiss
    document.addEventListener("click", () => {
        admClassDropdown.classList.remove("show");
        document.getElementById("admClassSelectContainer").classList.remove("active-select");
        admLevelDropdown.classList.remove("show");
        document.getElementById("admLevelSelectContainer").classList.remove("active-select");
    });
}

// ==========================================
// EVENT LISTENERS & INTERACTIVE ROUTINES
// ==========================================
function bindEventHandlers() {
    // Lang Switch
    document.getElementById("langENBtn").addEventListener("click", () => {
        if (currentLang === "en") return;
        currentLang = "en";
        localStorage.setItem("app_lang", "en");
        document.getElementById("langENBtn").classList.add("active");
        document.getElementById("langCNBtn").classList.remove("active");
        compileLocalization();
    });

    document.getElementById("langCNBtn").addEventListener("click", () => {
        if (currentLang === "cn") return;
        currentLang = "cn";
        localStorage.setItem("app_lang", "cn");
        document.getElementById("langCNBtn").classList.add("active");
        document.getElementById("langENBtn").classList.remove("active");
        compileLocalization();
    });

    // Bottom Menu Sheet Toggles
    const bsheet = document.getElementById("mainMenuBackdrop");
    document.getElementById("btnMainMenuSheetTrigger").addEventListener("click", () => {
        bsheet.classList.add("active");
    });
    
    document.getElementById("btnMainMenuSheetClose").addEventListener("click", () => {
        bsheet.classList.remove("active");
    });
    
    bsheet.addEventListener("click", (e) => {
        if (e.target === bsheet) bsheet.classList.remove("active");
    });

    // Search query keypress handler
    document.getElementById("studentSearchField").addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderStudentsList();
    });

    // Main bottom-menu navigation handlers
    document.getElementById("btnMenuStats").addEventListener("click", () => {
        bsheet.classList.remove("active");
        document.getElementById("statsOverlay").classList.add("open");
        updateAnalyticsDashboard();
    });
    document.getElementById("btnStatsClose").addEventListener("click", () => {
        document.getElementById("statsOverlay").classList.remove("open");
    });

    document.getElementById("btnMenuAdmin").addEventListener("click", () => {
        bsheet.classList.remove("active");
        document.getElementById("adminOverlay").classList.add("open");
    });
    document.getElementById("btnAdminClose").addEventListener("click", () => {
        document.getElementById("adminOverlay").classList.remove("open");
    });

    document.getElementById("btnMenuThemes").addEventListener("click", () => {
        bsheet.classList.remove("active");
        document.getElementById("themeCustomizerOverlay").classList.add("open");
    });
    document.getElementById("btnThemeClose").addEventListener("click", () => {
        document.getElementById("themeCustomizerOverlay").classList.remove("open");
    });

    document.getElementById("btnMenuFeedback").addEventListener("click", () => {
        bsheet.classList.remove("active");
        document.getElementById("feedbackOverlay").classList.add("open");
    });
    document.getElementById("btnFeedbackClose").addEventListener("click", () => {
        document.getElementById("feedbackOverlay").classList.remove("open");
    });

    document.getElementById("btnMenuAbout").addEventListener("click", () => {
        bsheet.classList.remove("active");
        document.getElementById("aboutOverlay").classList.add("open");
    });
    document.getElementById("btnAboutClose").addEventListener("click", () => {
        document.getElementById("aboutOverlay").classList.remove("open");
    });

    document.getElementById("btnMenuLogout").addEventListener("click", () => {
        bsheet.classList.remove("active");
        document.getElementById("logoutConfirmOverlay").classList.add("active");
    });

    // Close bookmark share card modal
    document.getElementById("btnShareCardClose").addEventListener("click", () => {
        document.getElementById("shareCardContainer").style.display = "none";
    });

    // Theme preset configuration selection
    document.querySelectorAll(".theme-card").forEach(tc => {
        tc.addEventListener("click", () => {
            currentTheme = tc.getAttribute("data-bg");
            localStorage.setItem("app_theme_p", currentTheme);
            configureThemes();
        });
    });

    // Preference switch visual togglers
    document.getElementById("btnToggleGlassEffects").addEventListener("click", () => {
        glassEffectsOn = !glassEffectsOn;
        localStorage.setItem("cfg_glass", glassEffectsOn);
        configureThemes();
    });

    document.getElementById("btnToggleDutyRail").addEventListener("click", () => {
        dutyRailOn = !dutyRailOn;
        localStorage.setItem("cfg_duty_rail", dutyRailOn);
        configureThemes();
    });

    document.getElementById("btnToggleLagReduction").addEventListener("click", () => {
        lagReductionOn = !lagReductionOn;
        localStorage.setItem("cfg_lag_red", lagReductionOn);
        configureThemes();
    });

    document.getElementById("btnToggleBetaLayout").addEventListener("click", () => {
        betaLayoutOn = !betaLayoutOn;
        localStorage.setItem("cfg_beta_layout", betaLayoutOn);
        configureThemes();
    });

    // Grid vs Map metrics toggles
    document.getElementById("btnStatsListView").addEventListener("click", () => {
        document.getElementById("btnStatsListView").classList.add("active");
        document.getElementById("btnStatsMapView").classList.remove("active");
        document.getElementById("statsDashboardBody").className = "m-body view-mode-list";
        document.getElementById("statsListContainer").style.display = "flex";
        document.getElementById("statsMap").style.display = "none";
        updateAnalyticsDashboard();
    });

    document.getElementById("btnStatsMapView").addEventListener("click", () => {
        document.getElementById("btnStatsMapView").classList.add("active");
        document.getElementById("btnStatsListView").classList.remove("active");
        document.getElementById("statsDashboardBody").className = "m-body view-mode-map";
        document.getElementById("statsListContainer").style.display = "none";
        document.getElementById("statsMap").style.display = "flex";
        updateAnalyticsDashboard();
    });

    // Onboarding guide exit proceed
    document.getElementById("btnUpdateIntroProceed").addEventListener("click", () => {
        document.getElementById("updateIntroScreen").classList.remove("active");
        runInteractiveTutorial();
    });

    document.getElementById("btnWelcomeGuideProceed").addEventListener("click", () => {
        stopInteractiveTutorial();
    });

    // Profile Trigger Close
    document.getElementById("btnUserProfile").addEventListener("click", () => {
        if (userAuthenticated) {
            document.getElementById("profileOverlay").classList.add("open");
        } else {
            document.getElementById("authScreen").classList.add("active");
        }
    });
    
    document.getElementById("btnProfileClose").addEventListener("click", () => {
        document.getElementById("profileOverlay").classList.remove("open");
    });
    
    document.getElementById("btnProfileSignOut").addEventListener("click", () => {
        document.getElementById("profileOverlay").classList.remove("open");
        signOutUserSession();
    });

    // Logouts Confirm exit selectors
    document.getElementById("btnConfirmExitYes").addEventListener("click", () => {
        document.getElementById("logoutConfirmOverlay").classList.remove("active");
        signOutUserSession();
    });
    document.getElementById("btnConfirmExitNo").addEventListener("click", () => {
        document.getElementById("logoutConfirmOverlay").classList.remove("active");
    });

    // Filter Rail Trigger close
    const filtDrawer = document.getElementById("filterDrawer");
    document.getElementById("btnFilterTrigger").addEventListener("click", () => {
        filtDrawer.classList.toggle("open");
        document.getElementById("btnFilterTrigger").classList.toggle("active", filtDrawer.classList.contains("open"));
    });

    document.getElementById("btnNewFilterClose").addEventListener("click", () => {
        filtDrawer.classList.remove("open");
        document.getElementById("btnFilterTrigger").classList.remove("active");
    });

    // Class dynamic selection chips Row
    document.getElementById("classFilterRow").addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        
        document.querySelectorAll("#classFilterRow .chip").forEach(ch => ch.classList.remove("active"));
        chip.classList.add("active");
        
        filterClass = chip.getAttribute("data-class");
        checkResetBarState();
        renderStudentsList();
    });

    // Grade Level scope selection chips Row
    document.getElementById("levelFilterRow").addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        
        document.querySelectorAll("#levelFilterRow .chip").forEach(ch => ch.classList.remove("active"));
        chip.classList.add("active");
        
        filterLevel = chip.getAttribute("data-level");
        checkResetBarState();
        renderStudentsList();
    });

    // Reset Filters Button Click
    document.getElementById("btnResetFilters").addEventListener("click", () => {
        resetRosterFilters();
    });

    // View Roster Layout Grid/List Toggle Switcher
    document.getElementById("btnViewModeToggle").addEventListener("click", () => {
        viewMode = (viewMode === "grid") ? "list" : "grid";
        localStorage.setItem("app_view_mode", viewMode);
        
        const root = document.getElementById("studentCellRoot");
        root.classList.toggle("compact-mode", viewMode === "list");
        document.getElementById("viewModeIcon").textContent = (viewMode === "grid") ? "grid_view" : "view_list";
    });

    // Duty Period rail click handlers
    document.getElementById("dutyRosterPeriodRail").addEventListener("click", (e) => {
        const item = e.target.closest(".tab-item");
        if (!item) return;

        document.querySelectorAll("#dutyRosterPeriodRail .tab-item").forEach(t => t.classList.remove("active"));
        item.classList.add("active");

        filterPeriod = item.getAttribute("data-period");
        renderStudentsList();
    });

    // FAQ collapsing items
    document.getElementById("faqInteractiveRoot").addEventListener("click", (e) => {
        const header = e.target.closest(".faq-header");
        if (!header) return;

        const item = header.closest(".faq-item");
        const isOpen = item.classList.contains("open");
        
        document.querySelectorAll(".faq-item").forEach(fi => fi.classList.remove("open"));
        if (!isOpen) {
            item.classList.add("open");
        }
    });
    
    document.getElementById("btnFaqClose").addEventListener("click", () => {
        document.getElementById("faqOverlay").classList.remove("open");
    });

    // Admin Tabs Switch Edit / Audits log
    document.getElementById("btnAdminTabEdit").addEventListener("click", () => {
        document.getElementById("btnAdminTabEdit").classList.add("active");
        document.getElementById("btnAdminTabAudit").classList.remove("active");
        document.getElementById("admTabEdit").style.display = "block";
        document.getElementById("admTabAudit").style.display = "none";
    });

    document.getElementById("btnAdminTabAudit").addEventListener("click", () => {
        document.getElementById("btnAdminTabAudit").classList.add("active");
        document.getElementById("btnAdminTabEdit").classList.remove("active");
        document.getElementById("admTabEdit").style.display = "none";
        document.getElementById("admTabAudit").style.display = "block";
        loadAuditLogHistory();
    });


    // Lockscreen Passcode Unlock proceed
    document.getElementById("btnAuthProceed").addEventListener("click", () => {
        proceedUserAuthentication();
    });

    document.getElementById("btnAuthSwitch").addEventListener("click", () => {
        toggleAuthSignupMode();
    });

    document.getElementById("btnAuthShowFAQ").addEventListener("click", () => {
        document.getElementById("authMoreMenu").classList.remove("show");
        document.getElementById("faqOverlay").classList.add("open");
    });

    document.getElementById("btnAuthShowAbout").addEventListener("click", () => {
        document.getElementById("authMoreMenu").classList.remove("show");
        document.getElementById("aboutOverlay").classList.add("open");
    });

    // More auth settings trigger
    document.getElementById("btnAuthMoreOptions").addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("authMoreMenu").classList.toggle("show");
    });
    
    document.addEventListener("click", () => {
        document.getElementById("authMoreMenu").classList.remove("show");
    });


    // Screen Drawing canvas sketching activation
    document.getElementById("btnMenuDoodle").addEventListener("click", () => {
        bsheet.classList.remove("active");
        enableDoodleDrawingMode();
    });


    // Context menu long-press events
    document.getElementById("btnCtxCopyEn").addEventListener("click", () => {
        const student = activeStudents.find(s => s.id === activeContextSid);
        if (student) {
            navigator.clipboard.writeText(student.name);
            spawnToast(LANGUAGES[currentLang].copiedMsg);
        }
        closeContextMenuBackdrop();
    });

    document.getElementById("btnCtxCopyCn").addEventListener("click", () => {
        const student = activeStudents.find(s => s.id === activeContextSid);
        if (student && student.nameCN) {
            navigator.clipboard.writeText(student.nameCN);
            spawnToast(LANGUAGES[currentLang].copiedMsg);
        }
        closeContextMenuBackdrop();
    });

    document.getElementById("btnCtxCopyID").addEventListener("click", () => {
        if (activeContextSid) {
            navigator.clipboard.writeText(activeContextSid);
            spawnToast(LANGUAGES[currentLang].copiedMsg);
        }
        closeContextMenuBackdrop();
    });

    document.getElementById("btnCtxFav").addEventListener("click", () => {
        toggleBookmarkState(activeContextSid);
        closeContextMenuBackdrop();
    });


    // Admin Config Actions
    document.getElementById("btnAdminSave").addEventListener("click", () => {
        commitStudentAdminRegister();
    });

    document.getElementById("btnAdminClearInputs").addEventListener("click", () => {
        clearAdminConfigInputs();
    });

    document.getElementById("ctxBackdrop").addEventListener("click", (e) => {
        if (e.target === document.getElementById("ctxBackdrop")) {
            closeContextMenuBackdrop();
        }
    });

    // Feedback rating stars click
    document.querySelectorAll(".f-star").forEach(star => {
        star.addEventListener("click", () => {
            const rating = parseInt(star.getAttribute("data-rating"));
            document.querySelectorAll(".f-star").forEach(s => {
                const r = parseInt(s.getAttribute("data-rating"));
                s.querySelector("span").textContent = r <= rating ? "star" : "star_outline";
            });
            star.classList.add("active");
        });
    });

    document.getElementById("btnFeedbackSend").addEventListener("click", () => {
        spawnToast(currentLang === "en" ? "Feedback submitted with success!" : "感谢您的建议，系统已成功收集反馈卡片。");
        document.getElementById("txtFeedbackCommentsInput").value = "";
        document.getElementById("feedbackOverlay").classList.remove("open");
    });
}

// ==========================================
// USER VALIDATION & FIREBASE AUTH UTILS
// ==========================================
let authSignupActive = false;
function toggleAuthSignupMode() {
    authSignupActive = !authSignupActive;
    
    const title = document.getElementById("lblAuthWelcome");
    const sub = document.getElementById("lblAuthIntro");
    const switchBtn = document.getElementById("btnAuthSwitch");
    const unlockBtn = document.getElementById("btnAuthProceed");
    
    if (authSignupActive) {
        title.textContent = currentLang === "en" ? "Register Advisor" : "管理员教务注册";
        sub.textContent = currentLang === "en" ? "Fill credentials below to create a secure coordinator account." : "请在下方填写凭证创建教务负责人账号，并分配管理权限。";
        switchBtn.textContent = currentLang === "en" ? "Understood, Back to Unlock" : "我已有管理员账号，直接登录";
        unlockBtn.textContent = currentLang === "en" ? "Complete Registration" : "注册排班账号";
    } else {
        compileLocalization();
    }
}

async function proceedUserAuthentication() {
    const email = document.getElementById("authEmailInput").value.trim();
    const pass = document.getElementById("authPasswordInput").value.trim();
    const errLabel = document.getElementById("authErrorMessage");
    
    if (!email || !pass) {
        errLabel.textContent = currentLang === "en" ? "Fill email and passcode details" : "账号或验证秘钥不能为空";
        errLabel.classList.add("show");
        return;
    }

    try {
        errLabel.classList.remove("show");
        document.getElementById("btnAuthProceed").disabled = true;

        if (authSignupActive) {
            // Firebase Signup
            if (auth) {
                await createUserWithEmailAndPassword(auth, email, pass);
                spawnToast(currentLang === "en" ? "Account created securely!" : "管理员注册成功并自动登录!");
            } else {
                localStorage.setItem("local_auth_email", email);
                localStorage.setItem("local_auth_pass", pass);
                spawnToast("Account saved locally (Offline Mode)");
            }
        } else {
            // Firebase Login
            if (auth) {
                await signInWithEmailAndPassword(auth, email, pass);
            } else {
                const savedE = localStorage.getItem("local_auth_email") || "rep@school.edu";
                const savedP = localStorage.getItem("local_auth_pass") || "2026";
                if (email === savedE && pass === savedP) {
                    processSuccessfulAccess(email);
                } else {
                    throw new Error("Invalid Credentials");
                }
            }
        }
    } catch (e) {
        errLabel.textContent = LANGUAGES[currentLang].incorrectPassMsg;
        errLabel.classList.add("show");
        document.getElementById("btnAuthProceed").disabled = false;
    }
}

function processSuccessfulAccess(email) {
    userAuthenticated = true;
    sessionUserEmail = email;
    
    document.getElementById("activeUserEmail").textContent = email;
    document.getElementById("authScreen").classList.remove("active");
    
    document.getElementById("authEmailInput").value = "";
    document.getElementById("authPasswordInput").value = "";
    document.getElementById("btnAuthProceed").disabled = false;

    // Load active student entries
    syncRostersFromCloud();
    spawnToast(LANGUAGES[currentLang].unlockedMsg);
}

function signOutUserSession() {
    if (auth) {
        signOut(auth);
    } else {
        userAuthenticated = false;
        sessionUserEmail = null;
        document.getElementById("authScreen").classList.add("active");
        spawnToast(currentLang === "en" ? "System locked with success." : "教务系统已成功断开校验。");
    }
}

// ==========================================
// FIRESTORE CLOUD DATABASE & LOCAL SYNC
// ==========================================
function syncRostersFromCloud() {
    if (db && auth && auth.currentUser) {
        // Realtime Firestore listener
        const col = collection(db, "students");
        onSnapshot(col, (snapshot) => {
            const list = [];
            snapshot.forEach(doc => {
                list.push({ id: doc.id, ...doc.data() });
            });
            activeStudents = list;
            
            // Re-render
            populateFilterChips();
            renderStudentsList();
        });
    } else {
        // Retrieve from localStorage or fallback
        const saved = localStorage.getItem("local_active_students");
        if (saved) {
            activeStudents = JSON.parse(saved);
        } else {
            activeStudents = [...BASE_STUDENTS];
            localStorage.setItem("local_active_students", JSON.stringify(activeStudents));
        }

        populateFilterChips();
        renderStudentsList();
    }
}

// Save or sync offline database changes
function saveActiveStudentsState() {
    if (db && auth && auth.currentUser) {
        // Synchronized in real time via onSnapshot listeners, manual additions call Firestore directly.
    } else {
        localStorage.setItem("local_active_students", JSON.stringify(activeStudents));
        renderStudentsList();
    }
}

// ==========================================
// EXPORTING AUDIT LOG TRAIL DATA
// ==========================================
function addAuditLogEntry(detail, actionUser = "Workspace Advisor Roster") {
    const log = {
        time: new Date().toLocaleString(),
        user: actionUser,
        detail: detail
    };

    let logHist = JSON.parse(localStorage.getItem("audit_log_v2026")) || [];
    logHist.unshift(log); // Prepend top log
    localStorage.setItem("audit_log_v2026", JSON.stringify(logHist));
}

function loadAuditLogHistory() {
    const root = document.getElementById("auditTrailLogRoot");
    const logs = JSON.parse(localStorage.getItem("audit_log_v2026")) || [];

    if (logs.length === 0) {
        root.innerHTML = `<div class="empty-msg" style="padding:20px 10px;">No logs recorded yet in 2026 runtime.</div>`;
        return;
    }

    root.innerHTML = "";
    logs.forEach(log => {
        const item = document.createElement("div");
        item.className = "audit-item";
        item.innerHTML = `
            <span class="audit-time">${log.time}</span>
            <span class="audit-user">&bull; Rep Session User: ${log.user}</span>
            <div class="audit-detail">
                <span class="audit-badge">${log.detail}</span>
            </div>
        `;
        root.appendChild(item);
    });
}

// ==========================================
// DOODLE INK CANVAS OVERLAY RENDER 
// ==========================================
function enableDoodleDrawingMode() {
    doodleMode = true;
    spawnToast(currentLang === "en" ? "Draw sketching overlay activated!" : "屏幕涂鸦模式已开启，用手指在屏幕上书写标记吧。");
    
    const canvas = document.getElementById("bgDoodleCanvas");
    const toolbar = document.getElementById("doodleToolbar");
    
    canvas.classList.add("draw-mode");
    toolbar.classList.add("show");

    // Clear and match view dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const ctx = canvas.getContext("2d");
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    // Mouse sketching binders
    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", drawSketch);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseout", stopDrawing);

    // Touch sketching binders (Mobile)
    canvas.addEventListener("touchstart", (e) => {
        const t = e.touches[0];
        startDrawing({ clientX: t.clientX, clientY: t.clientY });
    });
    canvas.addEventListener("touchmove", (e) => {
        const t = e.touches[0];
        drawSketch({ clientX: t.clientX, clientY: t.clientY });
    });
    canvas.addEventListener("touchend", stopDrawing);

    function startDrawing(e) {
        isDrawing = true;
        [lastX, lastY] = [e.clientX, e.clientY];
    }

    function drawSketch(e) {
        if (!isDrawing) return;
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(e.clientX, e.clientY);
        
        ctx.strokeStyle = doodleColor;
        ctx.lineWidth = doodleLineWidth;
        ctx.stroke();
        [lastX, lastY] = [e.clientX, e.clientY];
    }

    function stopDrawing() {
        isDrawing = false;
    }

    // Colors pallette
    const btnPal = document.getElementById("btnDoodleColor");
    const palDropdown = document.getElementById("doodleColorPalette");
    
    // Un-bind and Rebind fresh click listeners
    const freshBtnPal = btnPal.cloneNode(true);
    btnPal.parentNode.replaceChild(freshBtnPal, btnPal);

    freshBtnPal.addEventListener("click", (e) => {
        e.stopPropagation();
        palDropdown.style.display = palDropdown.style.display === "flex" ? "none" : "flex";
    });

    document.querySelectorAll(".d-color").forEach(dc => {
        dc.addEventListener("click", () => {
            document.querySelectorAll(".d-color").forEach(c => c.classList.remove("active"));
            dc.classList.add("active");
            
            doodleColor = dc.getAttribute("data-color");
            freshBtnPal.style.background = doodleColor;
            doodleLineWidth = 3;
            palDropdown.style.display = "none";
        });
    });

    // Ink Eraser trigger
    const btnEraser = document.getElementById("btnDoodleEraser");
    const freshBtnEraser = btnEraser.cloneNode(true);
    btnEraser.parentNode.replaceChild(freshBtnEraser, btnEraser);
    
    freshBtnEraser.addEventListener("click", () => {
        doodleColor = "rgba(0,0,0,1)"; // Background transparent erases to canvas layer
        // Simple trick: change drawing composite operation to clear drawing blocks
        ctx.globalCompositeOperation = "destination-out";
        doodleLineWidth = 24;
        freshBtnPal.style.background = "#D1D1D6";
        spawnToast(currentLang === "en" ? "Eraser mode on (thick size)" : "特厚墨水橡皮擦功能已开启");
    });

    // Erase restore composite
    freshBtnPal.addEventListener("click", () => {
        ctx.globalCompositeOperation = "source-over";
    });

    // Clear Canvas
    const btnClear = document.getElementById("btnDoodleClear");
    btnClear.addEventListener("click", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        spawnToast(currentLang === "en" ? "Canvas cleared!" : "画布涂画已成功格式化！");
    });

    // Dismiss doodle mode view
    const btnExit = document.getElementById("btnDoodleExit");
    btnExit.addEventListener("click", () => {
        doodleMode = false;
        canvas.classList.remove("draw-mode");
        toolbar.classList.remove("show");
        palDropdown.style.display = "none";
        ctx.clearRect(0,0,canvas.width,canvas.height);
        
        // Remove event targets
        canvas.removeEventListener("mousedown", startDrawing);
        canvas.removeEventListener("mousemove", drawSketch);
        canvas.removeEventListener("mouseup", stopDrawing);
    });
}

// ==========================================
// WORKSPACE ONBOARDING STEP TUTORIALS  
// ==========================================
let tutorialStepActive = 0;
const TUT_STEPS = [
    { target: "iosHeader", en: "Monitor dynamic date snapshots, language modifiers and metrics totals here.", cn: "在此处可实时查看当前日期名册，更改英语/简体中文，监测学生代表验证情况等。" },
    { target: "btnFilterTrigger", en: "Toggle class filters drawer layout, with collapsible levels criteria.", cn: "轻点筛选即可召回侧滑抽屉，年级分组及年段标准在里面一目了然。" },
    { target: "btnMainMenuSheetTrigger", en: "Utilities sheet config contains stats dashboards, draw-board doodles and Locks.", cn: "底部的教务百宝箱集合了比率多平面图，屏幕涂鸦墨水笔以及锁定锁定账号按钮。" }
];

function runInteractiveTutorial() {
    tutorialStepActive = 0;
    document.body.classList.add("coach-active");
    
    const overlay = document.getElementById("coachOverlay");
    if (!overlay) {
        // Create coach overlay on top if missing
        const div = document.createElement("div");
        div.id = "coachOverlay";
        div.className = "show";
        div.innerHTML = `
            <div class="coach-tooltip" id="coachTip">Welcome step guide...</div>
            <div class="coach-continue" id="coachTipContinue">TAP TOOLTIP TO CONTINUE / 点击提示框继续</div>
        `;
        document.body.appendChild(div);
        
        div.addEventListener("click", nextInteractiveTutorialStep);
    } else {
        overlay.classList.add("show");
    }

    renderInteractiveTutorialStep();
}

function renderInteractiveTutorialStep() {
    const step = TUT_STEPS[tutorialStepActive];
    const tip = document.getElementById("coachTip");

    // Remove old highlights
    document.querySelectorAll(".coach-highlight").forEach(el => el.classList.remove("coach-highlight"));
    document.getElementById("iosHeader").classList.remove("coach-header-lift");

    const targetVal = document.getElementById(step.target);
    if (targetVal) {
        targetVal.classList.add("coach-highlight");
        if (step.target === "iosHeader") {
            targetVal.classList.add("coach-header-lift");
        }
        
        const coords = targetVal.getBoundingClientRect();
        
        // Tooltip formatting details
        tip.style.top = step.target === "iosHeader" ? `${coords.bottom + 15}px` : `${coords.top - 150}px`;
        tip.style.left = `${Math.max(16, Math.min(window.innerWidth - 300, coords.left))}px`;
    }

    tip.textContent = currentLang === "en" ? step.en : step.cn;
}

function nextInteractiveTutorialStep() {
    tutorialStepActive++;
    if (tutorialStepActive >= TUT_STEPS.length) {
        stopInteractiveTutorial();
    } else {
        renderInteractiveTutorialStep();
    }
}

function stopInteractiveTutorial() {
    document.body.classList.remove("coach-active");
    
    const overlay = document.getElementById("coachOverlay");
    if (overlay) {
        overlay.classList.remove("show");
        overlay.remove();
    }

    // Clean highlights
    document.querySelectorAll(".coach-highlight").forEach(el => {
        el.classList.remove("coach-highlight");
    });
    document.getElementById("iosHeader").classList.remove("coach-header-lift");
}

// ==========================================
// FILTERS DRILL DOWN CHIPS POPULATER  
// ==========================================
function populateFilterChips() {
    const classRow = document.getElementById("classFilterRow");
    const levelRow = document.getElementById("levelFilterRow");

    // Clear loadings
    document.getElementById("classFilterLoading")?.remove();
    document.getElementById("levelFilterLoading")?.remove();

    // Preserve first chip
    const classAll = classRow.querySelector('[data-class="all_classes"]');
    classRow.innerHTML = "";
    classRow.appendChild(classAll);

    const levelAll = levelRow.querySelector('[data-level="all_levels"]');
    levelRow.innerHTML = "";
    levelRow.appendChild(levelAll);

    // Extract unique values
    const uniqueClasses = [...new Set(activeStudents.map(s => s.classGroup))].sort();
    const uniqueLevels = [...new Set(activeStudents.map(s => s.gradeLevel))].sort();

    uniqueClasses.forEach(c => {
        if (!c) return;
        const btn = document.createElement("button");
        btn.className = `chip ${filterClass === c ? "active" : ""}`;
        btn.setAttribute("data-class", c);
        btn.textContent = c;
        classRow.appendChild(btn);
    });

    uniqueLevels.forEach(lvl => {
        if (!lvl) return;
        const btn = document.createElement("button");
        btn.className = `chip ${filterLevel === lvl ? "active" : ""}`;
        btn.setAttribute("data-level", lvl);
        btn.textContent = lvl;
        levelRow.appendChild(btn);
    });
}

// Check if filter reset console should appear
function checkResetBarState() {
    const isFiltered = filterClass !== "all_classes" || filterLevel !== "all_levels";
    const rbar = document.getElementById("reset-bar");
    
    if (isFiltered) {
        rbar.classList.add("show");
    } else {
        rbar.classList.remove("show");
    }
}

function resetRosterFilters() {
    filterClass = "all_classes";
    filterLevel = "all_levels";
    
    // Clear chips active classes
    document.querySelectorAll("#classFilterRow .chip").forEach(c => {
        c.classList.toggle("active", c.getAttribute("data-class") === "all_classes");
    });

    document.querySelectorAll("#levelFilterRow .chip").forEach(lvl => {
        lvl.classList.toggle("active", lvl.getAttribute("data-level") === "all_levels");
    });

    checkResetBarState();
    renderStudentsList();
    spawnToast(currentLang === "en" ? "Filters reset!" : "所有教务筛选器均已成功重置！");
}

// ==========================================
// ADMIN REGISTER WRITING SYSTEM (CRUD)
// ==========================================
async function commitStudentAdminRegister() {
    const name = document.getElementById("admStudentName").value.trim();
    const nameCN = document.getElementById("admStudentNameCN").value.trim();
    const id = document.getElementById("admStudentID").value.trim();
    const classGroup = document.getElementById("admClassSelectedText").textContent;
    const gradeLevel = document.getElementById("admLevelSelectedText").textContent;

    if (!name || !id || classGroup.includes("Select") || gradeLevel.includes("Select")) {
        spawnToast(currentLang === "en" ? "Complete student register entries first" : "请完整填写学生姓名、英文名、分配班级和就读阶段", true);
        return;
    }

    // New student template payload
    const payload = {
        name: name,
        nameCN: nameCN || name,
        classGroup: classGroup,
        gradeLevel: gradeLevel,
        periods: ["morning_duty", "lunch_duty"] // default duty periods
    };

    try {
        if (db && auth && auth.currentUser) {
            // Write directly to cloud Firestore database
            const docRef = doc(db, "students", id);
            await setDoc(docRef, payload);
        } else {
            // Write to offline memory state storage
            const existIdx = activeStudents.findIndex(s => s.id === id);
            if (existIdx !== -1) {
                activeStudents[existIdx] = { id, ...payload };
                addAuditLogEntry(`Modified roster child details: ${id}`);
            } else {
                activeStudents.push({ id, ...payload });
                addAuditLogEntry(`Added new student roster registry: ${id}`);
            }
            saveActiveStudentsState();
        }

        spawnToast(LANGUAGES[currentLang].addedMsg);
        clearAdminConfigInputs();

        // Regenerate views
        populateFilterChips();
        renderStudentsList();
    } catch (e) {
        spawnToast("Admin syncing error: " + e.message, true);
    }
}

function clearAdminConfigInputs() {
    document.getElementById("admStudentName").value = "";
    document.getElementById("admStudentNameCN").value = "";
    document.getElementById("admStudentID").value = "";
    document.getElementById("admClassSelectedText").textContent = LANGUAGES[currentLang].classGroupText;
    document.getElementById("admLevelSelectedText").textContent = LANGUAGES[currentLang].gradeLevelText;
}

// Bookmark toggler
function toggleBookmarkState(sid) {
    const idx = bookmarks.indexOf(sid);
    if (idx !== -1) {
        bookmarks.splice(idx, 1);
        spawnToast(currentLang === "en" ? "Unflagged student bookmark" : "已成功取消班级特别置顶置顶关注");
    } else {
        bookmarks.push(sid);
        spawnToast(currentLang === "en" ? "Flagged student bookmark" : "名册条目已成功设定为特别置顶关注");
    }
    localStorage.setItem("app_bookmarks", JSON.stringify(bookmarks));
    renderStudentsList();
}

function closeContextMenuBackdrop() {
    document.getElementById("ctxBackdrop").classList.remove("active");
    activeContextSid = null;
}

// ==========================================
// SYSTEM BOOTSTRAPPINGS (ONLOAD INITIALIZE)
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
    // Bind click toggles
    bindEventHandlers();

    // Check layouts toggles class
    const root = document.getElementById("studentCellRoot");
    root.classList.toggle("compact-mode", viewMode === "list");
    document.getElementById("viewModeIcon").textContent = (viewMode === "grid") ? "grid_view" : "view_list";

    // Setup active themes stylings UI
    configureThemes();

    // Check dynamic language
    document.getElementById("langENBtn").classList.toggle("active", currentLang === "en");
    document.getElementById("langCNBtn").classList.toggle("active", currentLang === "cn");

    // Custom select configuration triggers
    configureCustomSelects();

    // Initialize Localization
    compileLocalization();

    // Monitor Firebase Auth changes
    if (auth) {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                // REP Logged in successfully
                processSuccessfulAccess(user.email);
            } else {
                // Locks App
                userAuthenticated = false;
                sessionUserEmail = null;
                document.getElementById("authScreen").classList.add("active");
                renderStudentsList();
            }
        });
    } else {
        // Run completely Offline
        document.getElementById("authScreen").classList.add("active");
        syncRostersFromCloud();
    }
});
