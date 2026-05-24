function renderSidebar(activePage) {
    var pages = [
        {id:'dashboard', href:'dashboard.html', icon:'ti-dashboard', label:'Tableau de Bord'},
        {id:'employee', href:'employees.html', icon:'ti-id-badge', label:'Employées'},
        {id:'department', href:'department.html', icon:'fa fa-th-large', label:'Postes'},
        {id:'leave', href:'leave-section.html', icon:'fa fa-sign-out', label:'Type de congés'},
        {id:'manage-leave', href:'#', icon:'ti-briefcase', label:'Demandes et historique', children:[
            {href:'pending-history.html', icon:'fa fa-spinner', label:'En attente'},
            {href:'approved-history.html', icon:'fa fa-check', label:'Approuver'},
            {href:'declined-history.html', icon:'fa fa-times-circle', label:'Refuser'},
            {href:'leave-history.html', icon:'fa fa-history', label:'Historique'},
        ]},
        {id:'manage-admin', href:'manage-admin.html', icon:'fa fa-lock', label:'Administrateur'},
    ];
    var html = '<nav><ul class="metismenu" id="menu">';
    pages.forEach(function(p) {
        var active = (activePage === p.id) ? 'active' : '';
        if (p.children) {
            var childOpen = p.children.some(function(c){ return c.href.indexOf(activePage) !== -1; });
            html += '<li class="'+(active||childOpen?'active':'')+'">';
            html += '<a href="'+p.href+'" aria-expanded="'+(childOpen?'true':'false')+'"><i class="'+p.icon+'"></i><span>'+p.label+'</span></a>';
            html += '<ul class="collapse'+(childOpen?' in':'')+'">';
            p.children.forEach(function(c){
                html += '<li><a href="'+c.href+'"><i class="'+c.icon+'"></i> '+c.label+'</a></li>';
            });
            html += '</ul></li>';
        } else {
            html += '<li class="'+active+'"><a href="'+p.href+'"><i class="'+p.icon+'"></i> <span>'+p.label+'</span></a></li>';
        }
    });
    html += '</ul></nav>';
    document.querySelector('.menu-inner').innerHTML = html;
}

function renderAdminHeader(adminName) {
    adminName = adminName || sessionStorage.getItem('alogin') || 'ADMIN';
    var notifHtml = '<li class="dropdown"><i class="ti-bell dropdown-toggle" data-toggle="dropdown"><span>3</span></i>'
        + '<div class="dropdown-menu bell-notify-box notify-box">'
        + '<span class="notify-title">Vous avez <b>3</b> notifications !</span>'
        + '<div class="notify-list">'
        + '<a href="employeeLeave-details.html" class="notify-item"><div class="notify-thumb"><i class="ti-comments-smiley btn-info"></i></div><div class="notify-text"><p><b>Jean Dupont<br/>(EMP001)</b> Viens de demander une congé!!</p><span>at 2026-05-24</span></div></a>'
        + '<a href="employeeLeave-details.html" class="notify-item"><div class="notify-thumb"><i class="ti-comments-smiley btn-info"></i></div><div class="notify-text"><p><b>Marie Claire<br/>(EMP002)</b> Viens de demander une congé!!</p><span>at 2026-05-23</span></div></a>'
        + '<a href="employeeLeave-details.html" class="notify-item"><div class="notify-thumb"><i class="ti-comments-smiley btn-info"></i></div><div class="notify-text"><p><b>Paul Martin<br/>(EMP003)</b> Viens de demander une congé!!</p><span>at 2026-05-22</span></div></a>'
        + '</div></div></li>';
    var profileHtml = '<div class="user-profile pull-right"><img class="avatar user-thumb" src="../assets/images/admin.png" alt="avatar"><h4 class="user-name dropdown-toggle" data-toggle="dropdown">'+adminName+' <i class="fa fa-angle-down"></i></h4><div class="dropdown-menu"><a class="dropdown-item" href="logout.html">Deconnexion</a></div></div>';
    var notifEl = document.querySelector('.notification-area');
    if (notifEl) notifEl.innerHTML = '<li id="full-view"><i class="ti-fullscreen"></i></li><li id="full-view-exit"><i class="ti-zoom-out"></i></li>' + notifHtml;
    var profileEl = document.querySelector('.user-profile.pull-right');
    if (profileEl) profileEl.outerHTML = profileHtml;
}

function checkAdminAuth() {
    if (!sessionStorage.getItem('alogin')) {
        window.location.href = 'index.html';
    }
}
