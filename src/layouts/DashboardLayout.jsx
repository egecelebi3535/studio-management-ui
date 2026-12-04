import Sidebar from '../components/Sidebar.jsx';

import Toolbar from '../components/Toolbar.jsx';

import AppFooter from '../components/AppFooter.jsx';

/*
Toolbar başlığın içeriğini üretir, başlığın menüye ve ana içeriğe göre konumu ise layoutun sorumluluğudur  import satırları sadece adları kullanabilir hale getirir
görünür sırayı aşağıdaki jsx kodları belirler
*/

export default function DashboardLayout({children}) {
    return (
        <div className = "dashboard panel-layout">
            <Sidebar />
            <div className = "panel-body">
                <Tollbar />
                <main>{childeren}</main>
                <AppFooter />
            </div>
        </div>
    );
}
